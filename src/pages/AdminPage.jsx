import { useContext, useState } from "react";
import { Navigate } from "react-router-dom";
import "../indexLogged.css";
import { LanguageContext } from "../contexts/language.context";
import { UserContext } from "../contexts/user.context";
import AdminUsers from "../components/admin/AdminUsers";
import AdminWhitelist from "../components/admin/AdminWhitelist";
import AdminModeration from "../components/admin/AdminModeration";
import AdminAppearance from "../components/admin/AdminAppearance";

export default function AdminPage() {

    const { lang } = useContext(LanguageContext);
    const language = lang.Admin;

    const { user } = useContext(UserContext);

    const [seccion, setSeccion] = useState("usuarios");

    if (!user?.id) {
        return null;
    }

    if (user.rol !== "admin") {
        return <Navigate to="/home" replace />;
    }

    const secciones = [
        { clave: "usuarios", texto: language.users },
        { clave: "whitelist", texto: language.whitelist },
        { clave: "moderacion", texto: language.moderation },
        { clave: "apariencia", texto: language.appearance }
    ];

    return (
        <div className="admin-page">
            <h2>{language.title}</h2>

            <nav className="admin-tabs" aria-label={language.title}>
                {secciones.map((opcion) => (
                    <button
                        key={opcion.clave}
                        type="button"
                        className={`admin-tab${seccion === opcion.clave ? " admin-tab--active" : ""}`}
                        aria-pressed={seccion === opcion.clave}
                        onClick={() => setSeccion(opcion.clave)}
                    >
                        {opcion.texto}
                    </button>
                ))}
            </nav>

            {seccion === "usuarios" && <AdminUsers catalogo={user.comunidades ?? []} />}
            {seccion === "whitelist" && <AdminWhitelist catalogo={user.comunidades ?? []} />}
            {seccion === "moderacion" && <AdminModeration catalogo={user.comunidades ?? []} />}
            {seccion === "apariencia" && <AdminAppearance />}
        </div>
    );
}
