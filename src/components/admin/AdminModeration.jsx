import { useContext, useEffect, useState } from "react";
import Button from "../Button";
import { LanguageContext } from "../../contexts/language.context";
import { useAdmin } from "../../hooks/useAdmin";

export default function AdminModeration({ catalogo }) {

    const { lang } = useContext(LanguageContext);
    const language = lang.Admin;
    const comunidadesLanguage = lang.Comunidades;

    const {
        cargarPublicaciones, cargarComentarios, borrarPublicacion, borrarComentario,
        error, message, cargando
    } = useAdmin();

    const [comunidad, setComunidad] = useState(catalogo[0] ?? "");
    const [page, setPage] = useState(1);
    const [listado, setListado] = useState(null);
    const [comentarios, setComentarios] = useState({});
    const [abiertos, setAbiertos] = useState([]);

    const nombre = (valor) => comunidadesLanguage[valor] ?? valor;

    const fecha = (valor) => valor ? new Date(valor).toLocaleString() : "";

    const cargar = async () => {
        const respuesta = await cargarPublicaciones(comunidad, page);

        if (!respuesta?.error) {
            setListado(respuesta);
            setComentarios({});
            setAbiertos([]);
        }
    };

    useEffect(() => {
        cargar();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [comunidad, page]);

    const cambiarComunidad = (valor) => {
        setComunidad(valor);
        setPage(1);
    };

    const verComentarios = async (publicacion) => {
        if (abiertos.includes(publicacion.id)) {
            setAbiertos((prev) => prev.filter((id) => id !== publicacion.id));
            return;
        }

        const respuesta = await cargarComentarios(publicacion.id);

        if (respuesta?.error) {
            return;
        }

        setComentarios((prev) => ({ ...prev, [publicacion.id]: respuesta }));
        setAbiertos((prev) => [...prev, publicacion.id]);
    };

    const eliminarPublicacion = async (publicacion) => {
        if (!confirm(language.confirm_delete_post)) {
            return;
        }

        const respuesta = await borrarPublicacion(publicacion.id);

        if (!respuesta?.error) {
            cargar();
        }
    };

    const eliminarComentario = async (publicacion, comentario) => {
        if (!confirm(language.confirm_delete_comment)) {
            return;
        }

        const respuesta = await borrarComentario(comentario.uuid);

        if (respuesta?.error) {
            return;
        }

        const actualizados = await cargarComentarios(publicacion.id);
        setComentarios((prev) => ({ ...prev, [publicacion.id]: actualizados }));
    };

    const publicaciones = listado?.data ?? [];
    const ultimaPagina = listado?.last_page ?? 1;

    return (
        <section className="admin-section">
            {error && <p className="error">{error}</p>}
            {message && <p className="message">{message}</p>}

            <div className="admin-toolbar">
                <label className="admin-select-label">
                    {language.community}
                    <select
                        className="imputs"
                        value={comunidad}
                        onChange={(event) => cambiarComunidad(event.target.value)}
                    >
                        {catalogo.map((opcion) => (
                            <option key={opcion} value={opcion}>{nombre(opcion)}</option>
                        ))}
                    </select>
                </label>
            </div>

            {listado === null && cargando && <p>{language.loading}</p>}

            {listado !== null && publicaciones.length === 0 && (
                <p className="admin-empty">{language.no_posts}</p>
            )}

            <div className="admin-list">
                {publicaciones.map((publicacion) => (
                    <article key={publicacion.id} className="admin-card">
                        <div className="admin-user-header">
                            <div>
                                <h3>{publicacion.user?.nickname ?? language.unknown_author}</h3>
                                <p className="admin-muted">{fecha(publicacion.created_at)}</p>
                            </div>
                            <span className="admin-badge">
                                {publicacion.comentarios_count ?? 0} {language.comments}
                            </span>
                        </div>

                        <p className="admin-excerpt">{publicacion.contenido}</p>

                        <div className="form-actions">
                            <Button type="button" onClick={() => verComentarios(publicacion)}>
                                {abiertos.includes(publicacion.id) ? language.hide_comments : language.show_comments}
                            </Button>
                            <Button
                                type="button"
                                className="buttonCancel"
                                onClick={() => eliminarPublicacion(publicacion)}
                                disabled={cargando}
                            >
                                {language.delete}
                            </Button>
                        </div>

                        {abiertos.includes(publicacion.id) && (
                            <div className="admin-comments">
                                {(comentarios[publicacion.id] ?? []).length === 0 && (
                                    <p className="admin-muted">{language.no_comments}</p>
                                )}

                                {(comentarios[publicacion.id] ?? []).map((comentario) => (
                                    <div key={comentario.uuid} className="admin-comment">
                                        <div className="admin-user-header">
                                            <div>
                                                <strong>{comentario.user?.nickname ?? language.unknown_author}</strong>
                                                <p className="admin-muted">{fecha(comentario.created_at)}</p>
                                            </div>
                                            <Button
                                                type="button"
                                                className="buttonCancel"
                                                onClick={() => eliminarComentario(publicacion, comentario)}
                                                disabled={cargando}
                                            >
                                                {language.delete}
                                            </Button>
                                        </div>
                                        <p>{comentario.contenido}</p>
                                    </div>
                                ))}
                            </div>
                        )}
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
