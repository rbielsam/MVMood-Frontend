import { useContext } from "react";
import { ComunidadContext } from "../contexts/comunidad.context";
import { LanguageContext } from "../contexts/language.context";
import { UserContext } from "../contexts/user.context";

export default function CommunityTabs() {

    const { lang } = useContext(LanguageContext);
    const language = lang.Comunidades;

    const { user } = useContext(UserContext);
    const { comunidades, comunidadActiva, cambiarComunidad } = useContext(ComunidadContext);

    if (user?.rol !== "admin" && comunidades.length < 2) {
        return null;
    }

    const nombreComunidad = (comunidad) => language[comunidad] ?? comunidad;

    return (
        <nav className="community-tabs" aria-label={language.title}>
            {comunidades.map((comunidad) => (
                <button
                    key={comunidad}
                    type="button"
                    className={`community-tab${comunidad === comunidadActiva ? " community-tab--active" : ""}`}
                    aria-pressed={comunidad === comunidadActiva}
                    onClick={() => cambiarComunidad(comunidad)}
                >
                    {nombreComunidad(comunidad)}
                </button>
            ))}
        </nav>
    );
}
