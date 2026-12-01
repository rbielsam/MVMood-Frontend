import { createContext, useContext, useMemo, useState } from "react";
import { UserContext } from "./user.context";

export const ComunidadContext = createContext();

/**
 * Guarda la comunidad activa de la sesión. Vivir en memoria es suficiente:
 * viaja en cada petición y no se guarda en la base de datos.
 */
export function ComunidadProvider({ children }) {

    const { user } = useContext(UserContext);

    const comunidades = useMemo(() => user?.comunidades ?? [], [user]);

    const [seleccionada, setSeleccionada] = useState("");

    const comunidadActiva = comunidades.includes(seleccionada)
        ? seleccionada
        : comunidades[0] ?? "";

    const cambiarComunidad = (comunidad) => {
        setSeleccionada(comunidad);
    };

    return (
        <ComunidadContext.Provider value={{ comunidades, comunidadActiva, cambiarComunidad }}>
            {children}
        </ComunidadContext.Provider>
    );
}
