import { useContext, useState } from "react";
import Button from "../Button";
import { LanguageContext } from "../../contexts/language.context";
import { useAdmin } from "../../hooks/useAdmin";

export default function AdminUserCreate({ catalogo, onCreated, onCancel }) {

    const { lang } = useContext(LanguageContext);
    const language = lang.Admin;
    const comunidadesLanguage = lang.Comunidades;

    const { crearUsuario, error, message, cargando, limpiarFeedback } = useAdmin();

    const [nickname, setNickname] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [comunidades, setComunidades] = useState([]);
    const [errorLocal, setErrorLocal] = useState("");

    const nombre = (comunidad) => comunidadesLanguage[comunidad] ?? comunidad;

    const toggle = (comunidad) => {
        setErrorLocal("");
        setComunidades((prev) => (
            prev.includes(comunidad)
                ? prev.filter((item) => item !== comunidad)
                : [...prev, comunidad]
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

        const respuesta = await crearUsuario({ nickname, email, password, comunidades });

        if (respuesta?.error) {
            return;
        }

        setNickname("");
        setEmail("");
        setPassword("");
        setComunidades([]);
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
                    <legend>{language.communities}</legend>
                    <div className="admin-checks">
                        {catalogo.map((comunidad) => (
                            <label key={comunidad} className="admin-check">
                                <input
                                    type="checkbox"
                                    checked={comunidades.includes(comunidad)}
                                    onChange={() => toggle(comunidad)}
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
