export const ZONAS = ["muro", "comentarios", "chat", "perfil", "notificaciones"];

export const RUTAS_ZONA = {
    muro: "/home",
    perfil: "/profile",
    notificaciones: "/notifications",
    chat: "/chat"
};

export function puedeEscribir(user) {
    if (!user?.id) {
        return false;
    }

    if (user.rol !== "demo") {
        return true;
    }

    return user.permisos?.escritura === true;
}

export function puedeVerZona(user, zona) {
    if (!user?.id) {
        return false;
    }

    if (user.rol !== "demo") {
        return true;
    }

    return (user.permisos?.zonas ?? ZONAS).includes(zona);
}

export function rutaPorDefecto(user) {
    const zona = ZONAS.find((nombre) => RUTAS_ZONA[nombre] && puedeVerZona(user, nombre));

    return zona ? RUTAS_ZONA[zona] : null;
}
