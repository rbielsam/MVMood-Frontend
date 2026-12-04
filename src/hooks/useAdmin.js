import { useContext, useState } from "react";
import { LanguageContext } from "../contexts/language.context";
import { UserContext } from "../contexts/user.context";

const mensajeDeError = (data) => {
    if (data?.errors) {
        const primero = Object.values(data.errors)[0];
        if (primero?.length) return primero[0];
    }

    return data?.message ?? "Error inesperado";
};

export function useAdmin() {

    const API_URL = import.meta.env.VITE_API_URL;

    const { token } = useContext(UserContext);
    const { lang } = useContext(LanguageContext);
    const language = lang.Admin;

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [cargando, setCargando] = useState(false);

    const limpiarFeedback = () => {
        setError("");
        setMessage("");
    };

    const peticion = async (ruta, { method = "GET", body } = {}) => {
        if (method !== "GET") {
            limpiarFeedback();
        } else {
            setError("");
        }

        setCargando(true);

        try {
            const response = await fetch(`${API_URL}${ruta}`, {
                method,
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Accept": "application/json",
                    ...(body ? { "Content-Type": "application/json" } : {})
                },
                body: body ? JSON.stringify(body) : undefined
            });

            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                const errorResponse = mensajeDeError(data);
                setError(errorResponse);
                return { error: errorResponse };
            }

            return data;

        } catch (err) {
            setError(err.message);
            return { error: err.message };
        } finally {
            setCargando(false);
        }
    };

    const listarUsuarios = ({ buscar = "", comunidad = "", baneado = "", page = 1 } = {}) => {
        const params = new URLSearchParams();

        if (buscar) params.set("buscar", buscar);
        if (comunidad) params.set("comunidad", comunidad);
        if (baneado !== "") params.set("baneado", baneado);
        params.set("page", page);

        return peticion(`/api/admin/usuarios?${params.toString()}`);
    };

    const crearUsuario = async (datos) => {
        const data = await peticion("/api/admin/usuarios", { method: "POST", body: datos });

        if (!data.error) {
            setMessage(language.ok_create_user);
        }

        return data;
    };

    const chatsAfectados = (id, comunidades) => {
        const params = new URLSearchParams();
        comunidades.forEach((comunidad) => params.append("comunidades[]", comunidad));

        return peticion(`/api/admin/usuarios/${id}/chats-afectados?${params.toString()}`);
    };

    const actualizarComunidades = async (id, comunidades) => {
        const data = await peticion(`/api/admin/usuarios/${id}/comunidades`, {
            method: "PUT",
            body: { comunidades }
        });

        if (!data.error) {
            setMessage(`${language.ok_communities} ${data.chats_eliminados ?? 0}`);
        }

        return data;
    };

    const actualizarPermisos = async (id, permisos) => {
        const data = await peticion(`/api/admin/usuarios/${id}/permisos`, {
            method: "PUT",
            body: permisos
        });

        if (!data.error) {
            setMessage(language.ok_permissions);
        }

        return data;
    };

    const cambiarBaneo = async (id, baneado) => {
        const data = await peticion(`/api/admin/usuarios/${id}/baneo`, {
            method: "PUT",
            body: { baneado }
        });

        if (!data.error) {
            setMessage(baneado ? language.ok_ban : language.ok_unban);
        }

        return data;
    };

    const eliminarUsuario = async (id) => {
        const data = await peticion(`/api/admin/usuarios/${id}`, { method: "DELETE" });

        if (!data.error) {
            setMessage(language.ok_delete_user);
        }

        return data;
    };

    const listarWhitelist = (page = 1) => {
        return peticion(`/api/admin/whitelist?page=${page}`);
    };

    const crearCorreo = async (datos) => {
        const data = await peticion("/api/admin/whitelist", { method: "POST", body: datos });

        if (!data.error) {
            setMessage(language.ok_create_email);
        }

        return data;
    };

    const eliminarCorreo = async (id) => {
        const data = await peticion(`/api/admin/whitelist/${id}`, { method: "DELETE" });

        if (!data.error) {
            setMessage(language.ok_delete_email);
        }

        return data;
    };

    const borrarPublicacion = async (uuid) => {
        const data = await peticion(`/api/admin/publicaciones/${uuid}`, { method: "DELETE" });

        if (!data.error) {
            setMessage(language.ok_delete_post);
        }

        return data;
    };

    const borrarComentario = async (uuid) => {
        const data = await peticion(`/api/admin/comentarios/${uuid}`, { method: "DELETE" });

        if (!data.error) {
            setMessage(language.ok_delete_comment);
        }

        return data;
    };

    const cargarPublicaciones = (comunidad, page = 1) => {
        const params = new URLSearchParams();

        if (comunidad) params.set("comunidad", comunidad);
        params.set("page", page);

        return peticion(`/api/home?${params.toString()}`);
    };

    const cargarComentarios = (uuid) => {
        return peticion(`/api/publicaciones/${uuid}/comentarios`);
    };

    const cargarConfiguracion = () => {
        return peticion("/api/admin/configuracion");
    };

    const guardarConfiguracion = async (datos) => {
        const data = await peticion("/api/admin/configuracion", { method: "PUT", body: datos });

        if (!data.error) {
            setMessage(language.ok_snow);
        }

        return data;
    };

    return {
        error,
        message,
        cargando,
        limpiarFeedback,
        listarUsuarios,
        crearUsuario,
        chatsAfectados,
        actualizarComunidades,
        actualizarPermisos,
        cambiarBaneo,
        eliminarUsuario,
        listarWhitelist,
        crearCorreo,
        eliminarCorreo,
        borrarPublicacion,
        borrarComentario,
        cargarPublicaciones,
        cargarComentarios,
        cargarConfiguracion,
        guardarConfiguracion
    };
}
