import { useContext, useState } from "react";
import Button from "../Button";
import { LanguageContext } from "../../contexts/language.context";
import { useAdmin } from "../../hooks/useAdmin";

export default function AdminCommunities({ usuario, catalogo, onClose, onSaved }) {

    const { lang } = useContext(LanguageContext);
    const language = lang.Admin;
    const comunidadesLanguage = lang.Comunidades;

    const { chatsAfectados, actualizarComunidades, error, cargando, limpiarFeedback } = useAdmin();

    const [seleccion, setSeleccion] = useState(usuario.comunidades ?? []);
    const [aviso, setAviso] = useState(null);
    const [errorLocal, setErrorLocal] = useState("");

    const nombre = (comunidad) => comunidadesLanguage[comunidad] ?? comunidad;

    const toggle = (comunidad) => {
        setErrorLocal("");
        setSeleccion((prev) => (
            prev.includes(comunidad)
                ? prev.filter((item) => item !== comunidad)
                : [...prev, comunidad]
        ));
    };

    const guardar = async () => {
        if (seleccion.length === 0) {
            setErrorLocal(language.min_one_community);
            return;
        }

        const seQuitaAlguna = (usuario.comunidades ?? []).some((comunidad) => !seleccion.includes(comunidad));

        if (!seQuitaAlguna) {
            await enviar();
            return;
        }

        const respuesta = await chatsAfectados(usuario.id, seleccion);

        if (respuesta?.error) {
            return;
        }

        setAviso(respuesta.total ?? 0);
    };

    const enviar = async () => {
        const respuesta = await actualizarComunidades(usuario.id, seleccion);

        if (respuesta?.error) {
            return;
        }

        onSaved(respuesta);
        onClose();
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-card admin-modal" onClick={(event) => event.stopPropagation()}>
                <div className="modal-header">
                    <h3>{language.communities_of} {usuario.nickname}</h3>
                    <button type="button" className="modal-close" onClick={onClose}>×</button>
                </div>

                {error && <p className="error">{error}</p>}
                {errorLocal && <p className="error">{errorLocal}</p>}

                {aviso === null ? (
                    <>
                        <div className="admin-checks">
                            {catalogo.map((comunidad) => (
                                <label key={comunidad} className="admin-check">
                                    <input
                                        type="checkbox"
                                        checked={seleccion.includes(comunidad)}
                                        onChange={() => toggle(comunidad)}
                                    />
                                    <span>{nombre(comunidad)}</span>
                                </label>
                            ))}
                        </div>

                        <div className="form-actions">
                            <Button onClick={guardar} disabled={cargando}>{language.save}</Button>
                            <Button className="buttonCancel" onClick={onClose}>{language.cancel}</Button>
                        </div>
                    </>
                ) : (
                    <>
                        <p className="admin-warning">
                            {language.chats_afectados.replace("{n}", aviso)}
                        </p>

                        <div className="form-actions">
                            <Button onClick={enviar} disabled={cargando}>{language.confirm}</Button>
                            <Button
                                className="buttonCancel"
                                onClick={() => { limpiarFeedback(); setAviso(null); }}
                            >
                                {language.cancel}
                            </Button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
