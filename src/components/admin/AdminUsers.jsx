import { useContext, useEffect, useState } from "react";
import Button from "../Button";
import { LanguageContext } from "../../contexts/language.context";
import { UserContext } from "../../contexts/user.context";
import { useAdmin } from "../../hooks/useAdmin";
import AdminCommunities from "./AdminCommunities";
import AdminUserCreate from "./AdminUserCreate";
import AdminPermisos from "./AdminPermisos";

const FILTROS_INICIALES = { buscar: "", comunidad: "", baneado: "" };

export default function AdminUsers({ catalogo }) {

    const { lang } = useContext(LanguageContext);
    const language = lang.Admin;
    const comunidadesLanguage = lang.Comunidades;

    const { user } = useContext(UserContext);

    const {
        listarUsuarios, cambiarBaneo, eliminarUsuario,
        error, message, cargando
    } = useAdmin();

    const [listado, setListado] = useState(null);
    const [borrador, setBorrador] = useState(FILTROS_INICIALES);
    const [filtros, setFiltros] = useState(FILTROS_INICIALES);
    const [page, setPage] = useState(1);
    const [editando, setEditando] = useState(null);
    const [permisosDe, setPermisosDe] = useState(null);
    const [mostrarAlta, setMostrarAlta] = useState(false);
    const [avisoLocal, setAvisoLocal] = useState("");

    const nombreComunidad = (comunidad) => comunidadesLanguage[comunidad] ?? comunidad;

    const cargar = async () => {
        const respuesta = await listarUsuarios({ ...filtros, page });

        if (!respuesta?.error) {
            setListado(respuesta);
        }
    };

    useEffect(() => {
        cargar();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [filtros, page]);

    const aplicarFiltros = (event) => {
        event.preventDefault();
        setPage(1);
        setFiltros({ ...borrador });
    };

    const limpiarFiltros = () => {
        setBorrador(FILTROS_INICIALES);
        setFiltros(FILTROS_INICIALES);
        setPage(1);
    };

    const alternarBaneo = async (usuario) => {
        const baneado = !usuario.banned_at;

        if (!confirm(baneado ? language.confirm_ban : language.confirm_unban)) {
            return;
        }

        const respuesta = await cambiarBaneo(usuario.id, baneado);

        if (!respuesta?.error) {
            cargar();
        }
    };

    const borrar = async (usuario) => {
        if (!confirm(`${language.confirm_delete} ${usuario.nickname}?`)) {
            return;
        }

        const respuesta = await eliminarUsuario(usuario.id);

        if (!respuesta?.error) {
            cargar();
        }
    };

    const usuarios = listado?.data ?? [];
    const ultimaPagina = listado?.last_page ?? 1;

    return (
        <section className="admin-section">
            {error && <p className="error">{error}</p>}
            {message && <p className="message">{message}</p>}
            {avisoLocal && <p className="message">{avisoLocal}</p>}

            <div className="admin-toolbar">
                <form className="admin-filters" onSubmit={aplicarFiltros}>
                    <input
                        className="imputs"
                        type="search"
                        placeholder={language.search}
                        value={borrador.buscar}
                        onChange={(event) => setBorrador({ ...borrador, buscar: event.target.value })}
                    />

                    <select
                        className="imputs"
                        aria-label={language.filter_comunidad}
                        value={borrador.comunidad}
                        onChange={(event) => setBorrador({ ...borrador, comunidad: event.target.value })}
                    >
                        <option value="">{language.filter_comunidad}: {language.all}</option>
                        {catalogo.map((comunidad) => (
                            <option key={comunidad} value={comunidad}>{nombreComunidad(comunidad)}</option>
                        ))}
                    </select>

                    <select
                        className="imputs"
                        aria-label={language.filter_baneado}
                        value={borrador.baneado}
                        onChange={(event) => setBorrador({ ...borrador, baneado: event.target.value })}
                    >
                        <option value="">{language.filter_baneado}: {language.all}</option>
                        <option value="0">{language.active}</option>
                        <option value="1">{language.banned}</option>
                    </select>

                    <div className="form-actions">
                        <Button type="submit">{language.filter}</Button>
                        <Button type="button" className="buttonCancel" onClick={limpiarFiltros}>{language.clear}</Button>
                    </div>
                </form>

                <Button onClick={() => setMostrarAlta(true)}>{language.create_user}</Button>
            </div>

            {mostrarAlta && (
                <div className="modal-overlay" onClick={() => setMostrarAlta(false)}>
                    <div className="modal-card admin-modal" onClick={(event) => event.stopPropagation()}>
                        <AdminUserCreate
                            catalogo={catalogo}
                            onCreated={() => {
                                setAvisoLocal(language.ok_create_user);
                                setMostrarAlta(false);
                                cargar();
                            }}
                            onCancel={() => setMostrarAlta(false)}
                        />
                    </div>
                </div>
            )}

            {listado === null && cargando && <p>{language.loading}</p>}

            {listado !== null && usuarios.length === 0 && (
                <p className="admin-empty">{language.no_results}</p>
            )}

            <div className="admin-list">
                {usuarios.map((usuario) => (
                    <article key={usuario.id} className="admin-card admin-user">
                        <div className="admin-user-header">
                            <div>
                                <h3>{usuario.nickname}</h3>
                                <p className="admin-muted">{usuario.email}</p>
                            </div>
                            <span className={`admin-badge${usuario.banned_at ? " admin-badge--danger" : " admin-badge--ok"}`}>
                                {usuario.banned_at ? language.banned : language.active}
                            </span>
                        </div>

                        <div className="admin-user-meta">
                            <span className="admin-badge">{usuario.rol}</span>
                            {(usuario.comunidades ?? []).map((comunidad) => (
                                <span key={comunidad} className="admin-chip">{nombreComunidad(comunidad)}</span>
                            ))}
                            {usuario.email_verified_at && (
                                <span className="admin-chip">{language.verified}</span>
                            )}
                        </div>

                        <div className="form-actions">
                            {usuario.rol !== "admin" && (
                                <Button onClick={() => setEditando(usuario)}>{language.communities}</Button>
                            )}

                            {usuario.rol === "demo" && (
                                <Button onClick={() => setPermisosDe(usuario)}>{language.permissions}</Button>
                            )}

                            {usuario.id !== user?.id && (
                                <>
                                    <Button
                                        className={usuario.banned_at ? "" : "buttonCancel"}
                                        onClick={() => alternarBaneo(usuario)}
                                        disabled={cargando}
                                    >
                                        {usuario.banned_at ? language.unban : language.ban}
                                    </Button>

                                    <Button
                                        className="buttonCancel"
                                        onClick={() => borrar(usuario)}
                                        disabled={cargando}
                                    >
                                        {language.delete}
                                    </Button>
                                </>
                            )}
                        </div>
                    </article>
                ))}
            </div>

            {ultimaPagina > 1 && (
                <div className="admin-pagination">
                    <Button
                        onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                        disabled={page === 1 || cargando}
                    >
                        {language.previous}
                    </Button>
                    <span>{page} / {ultimaPagina}</span>
                    <Button
                        onClick={() => setPage((prev) => Math.min(ultimaPagina, prev + 1))}
                        disabled={page === ultimaPagina || cargando}
                    >
                        {language.next}
                    </Button>
                </div>
            )}

            {editando && (
                <AdminCommunities
                    usuario={editando}
                    catalogo={catalogo}
                    onClose={() => setEditando(null)}
                    onSaved={(respuesta) => {
                        setAvisoLocal(`${language.ok_communities} ${respuesta.chats_eliminados ?? 0}`);
                        cargar();
                    }}
                />
            )}

            {permisosDe && (
                <AdminPermisos
                    usuario={permisosDe}
                    onClose={() => setPermisosDe(null)}
                    onSaved={() => {
                        setAvisoLocal(language.ok_permissions);
                        cargar();
                    }}
                />
            )}
        </section>
    );
}
