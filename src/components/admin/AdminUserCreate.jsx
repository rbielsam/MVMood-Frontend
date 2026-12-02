import { useContext, useState } from "react";
import Button from "../Button";
import { LanguageContext } from "../../contexts/language.context";
import { useAdmin } from "../../hooks/useAdmin";
import { ZONAS } from "../../utils/permisos";

export default function AdminUserCreate({ catalogo, onCreated, onCancel }) {

    const { lang } = useContext(LanguageContext);
    const language = lang.Admin;
    const comunidadesLanguage = lang.Comunidades;

    const { crearUsuario, error, message, cargando, limpiarFeedback } = useAdmin();

    const [nickname, setNickname] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [comunidades, setComunidades] = useState([]);
    const [rol, setRol] = useState("user");
    const [escritura, setEscritura] = useState(false);
    const [zonas, setZonas] = useState(ZONAS);
    const [errorLocal, setErrorLocal] = useState("");

    const nombre = (comunidad) => comunidadesLanguage[comunidad] ?? comunidad;
    const nombreZona = (zona) => language[`zona_${zona}`] ?? zona;

    const cambiarRol = (nuevoRol) => {
        setErrorLocal("");
        setRol(nuevoRol);
        setComunidades(nuevoRol === "demo" ? ["demo"] : []);
    };

    const toggle = (comunidad) => {
        setErrorLocal("");
        setComunidades((prev) => (
            prev.includes(comunidad)
                ? prev.filter((item) => item !== comunidad)
                : [...prev, comunidad]
        ));
    };

    const toggleZona = (zona) => {
        setZonas((prev) => (
            prev.includes(zona)
                ? prev.filter((item) => item !== zona)
                : [...prev, zona]
        ));
    };

    const enviar = async (event) => {
        event.preventDefault();
        limpiarFeedback();
        setErrorLocal("");

        if (comunidades.length === 0) {
            setErrorLocal(language.min_one_community);
            return;
        }

        const datos = { nickname, email, password, comunidades, rol };

        if (rol === "demo") {
            datos.escritura = escritura;
            datos.zonas = zonas;
        }

        const respuesta = await crearUsuario(datos);

        if (respuesta?.error) {
            return;
        }

        setNickname("");
        setEmail("");
        setPassword("");
        setComunidades([]);
        setRol("user");
        setEscritura(false);
        setZonas(ZONAS);
        onCreated();
    };

    return (
        <div className="admin-card">
            <h3>{language.create_user}</h3>

            <p className="admin-hint">{language.create_user_hint}</p>

            {error && <p className="error">{error}</p>}
            {errorLocal && <p className="error">{errorLocal}</p>}
            {message && <p className="message">{message}</p>}

            <form className="admin-form" onSubmit={enviar}>
                <label>
                    {language.nickname}
                    <input
                        className="imputs"
                        type="text"
                        value={nickname}
                        onChange={(event) => setNickname(event.target.value)}
                        required
                    />
                </label>

                <label>
                    {language.email}
                    <input
                        className="imputs"
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        required
                    />
                </label>

                <label>
                    {language.password}
                    <input
                        className="imputs"
                        type="password"
                        minLength={8}
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                    />
                </label>

                <fieldset className="admin-fieldset">
                    <legend>{language.account_type}</legend>
                    <div className="admin-checks">
                        <label className="admin-check">
                            <input
                                type="radio"
                                name="tipo-cuenta"
                                checked={rol === "user"}
                                onChange={() => cambiarRol("user")}
                            />
                            <span>{language.type_user}</span>
                        </label>
                        <label className="admin-check">
                            <input
                                type="radio"
                                name="tipo-cuenta"
                                checked={rol === "demo"}
                                onChange={() => cambiarRol("demo")}
                            />
                            <span>{language.type_demo}</span>
                        </label>
                    </div>
                </fieldset>

                {rol === "demo" && (
                    <>
                        <p className="admin-hint">{language.demo_hint}</p>

                        <label className="admin-check">
                            <input
                                type="checkbox"
                                checked={escritura}
                                onChange={(event) => setEscritura(event.target.checked)}
                            />
                            <span>{language.writing}</span>
                        </label>

                        <fieldset className="admin-fieldset">
                            <legend>{language.zones}</legend>
                            <div className="admin-checks">
                                {ZONAS.map((zona) => (
                                    <label key={zona} className="admin-check">
                                        <input
                                            type="checkbox"
                                            checked={zonas.includes(zona)}
                                            onChange={() => toggleZona(zona)}
                                        />
                                        <span>{nombreZona(zona)}</span>
                                    </label>
                                ))}
                            </div>
                        </fieldset>
                    </>
                )}

                <fieldset className="admin-fieldset">
                    <legend>{language.communities}</legend>
                    <div className="admin-checks">
                        {(rol === "demo" ? ["demo"] : catalogo).map((comunidad) => (
                            <label key={comunidad} className="admin-check">
                                <input
                                    type="checkbox"
                                    checked={comunidades.includes(comunidad)}
                                    onChange={() => toggle(comunidad)}
                                    disabled={rol === "demo"}
                                />
                                <span>{nombre(comunidad)}</span>
                            </label>
                        ))}
                    </div>
                </fieldset>

                <div className="form-actions">
                    <Button type="submit" disabled={cargando}>{language.create_user}</Button>
                    <Button type="button" className="buttonCancel" onClick={onCancel}>{language.cancel}</Button>
                </div>
            </form>
        </div>
    );
}
