import { useContext, useEffect, useState } from "react";
import Button from "../Button";
import { LanguageContext } from "../../contexts/language.context";
import { useAdmin } from "../../hooks/useAdmin";

export default function AdminWhitelist({ catalogo }) {

    const { lang } = useContext(LanguageContext);
    const language = lang.Admin;
    const comunidadesLanguage = lang.Comunidades;

    const { listarWhitelist, crearCorreo, eliminarCorreo, error, message, cargando, limpiarFeedback } = useAdmin();

    const [listado, setListado] = useState(null);
    const [page, setPage] = useState(1);
    const [email, setEmail] = useState("");
    const [comunidades, setComunidades] = useState([]);
    const [errorLocal, setErrorLocal] = useState("");

    const nombre = (comunidad) => comunidadesLanguage[comunidad] ?? comunidad;
    const catalogoWhitelist = catalogo.filter((comunidad) => comunidad !== "demo");

    const cargar = async () => {
        const respuesta = await listarWhitelist(page);

        if (!respuesta?.error) {
            setListado(respuesta);
        }
    };

    useEffect(() => {
        cargar();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [page]);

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

        const respuesta = await crearCorreo({ email, comunidades });

        if (respuesta?.error) {
            return;
        }

        setEmail("");
        setComunidades([]);

        if (page === 1) {
            cargar();
        } else {
            setPage(1);
        }
    };

    const borrar = async (correo) => {
        if (!confirm(`${language.confirm_delete_email} ${correo.email}?`)) {
            return;
        }

        const respuesta = await eliminarCorreo(correo.id);

        if (!respuesta?.error) {
            cargar();
        }
    };

    const correos = listado?.data ?? [];
    const ultimaPagina = listado?.last_page ?? 1;

    return (
        <section className="admin-section">
            {error && <p className="error">{error}</p>}
            {message && <p className="message">{message}</p>}
            {errorLocal && <p className="error">{errorLocal}</p>}

            <form className="admin-card admin-form" onSubmit={enviar}>
                <h3>{language.whitelist}</h3>
                <p className="admin-hint">{language.whitelist_hint}</p>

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

                <fieldset className="admin-fieldset">
                    <legend>{language.communities}</legend>
                    <div className="admin-checks">
                        {catalogoWhitelist.map((comunidad) => (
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
                    <Button type="submit" disabled={cargando}>{language.add_email}</Button>
                </div>
            </form>

            {listado === null && cargando && <p>{language.loading}</p>}

            {listado !== null && correos.length === 0 && (
                <p className="admin-empty">{language.no_results}</p>
            )}

            <div className="admin-list">
                {correos.map((correo) => (
                    <article key={correo.id} className="admin-card">
                        <div className="admin-user-header">
                            <div>
                                <h3>{correo.email}</h3>
                                <div className="admin-user-meta">
                                    {(correo.comunidades ?? []).map((comunidad) => (
                                        <span key={comunidad} className="admin-chip">{nombre(comunidad)}</span>
                                    ))}
                                </div>
                            </div>
                            <span className={`admin-badge${correo.used_at ? "" : " admin-badge--ok"}`}>
                                {correo.used_at ? language.used : language.available}
                            </span>
                        </div>

                        <div className="form-actions">
                            <Button
                                type="button"
                                className="buttonCancel"
                                onClick={() => borrar(correo)}
                                disabled={cargando}
                            >
                                {language.delete}
                            </Button>
                        </div>
                    </article>
                ))}
            </div>

            {ultimaPagina > 1 && (
                <div className="admin-pagination">
                    <Button
                        type="button"
                        onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                        disabled={page === 1 || cargando}
                    >
                        {language.previous}
                    </Button>
                    <span>{page} / {ultimaPagina}</span>
                    <Button
                        type="button"
                        onClick={() => setPage((prev) => Math.min(ultimaPagina, prev + 1))}
                        disabled={page === ultimaPagina || cargando}
                    >
                        {language.next}
                    </Button>
                </div>
            )}
        </section>
    );
}
