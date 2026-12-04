import { useEffect, useMemo, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;
const CANTIDAD_COPOS = 24;

function crearCopos() {
    return Array.from({ length: CANTIDAD_COPOS }, (_, indice) => ({
        id: indice,
        left: Math.random() * 100,
        tamano: 3 + Math.random() * 5,
        duracion: 8 + Math.random() * 10,
        retardo: -Math.random() * 18,
        deriva: (Math.random() - 0.5) * 120,
        opacidad: 0.35 + Math.random() * 0.5
    }));
}

export default function SnowEffect() {

    const [activa, setActiva] = useState(false);
    const [movimientoReducido, setMovimientoReducido] = useState(false);
    const copos = useMemo(() => crearCopos(), []);

    useEffect(() => {
        const media = window.matchMedia("(prefers-reduced-motion: reduce)");
        const actualizar = () => setMovimientoReducido(media.matches);

        actualizar();
        media.addEventListener("change", actualizar);

        return () => media.removeEventListener("change", actualizar);
    }, []);

    useEffect(() => {
        let cancelado = false;

        const cargar = async () => {
            try {
                const response = await fetch(`${API_URL}/api/configuracion`, {
                    cache: "no-store",
                    headers: {
                        "Accept": "application/json"
                    }
                });

                if (!response.ok) return;

                const data = await response.json();

                if (!cancelado) {
                    setActiva(Boolean(data.nieve));
                }
            } catch {
                // Sin conexión no se muestra el efecto.
            }
        };

        const escuchar = (event) => setActiva(Boolean(event.detail?.nieve));

        cargar();
        window.addEventListener("mvmood:nieve", escuchar);

        return () => {
            cancelado = true;
            window.removeEventListener("mvmood:nieve", escuchar);
        };
    }, []);

    if (!activa || movimientoReducido) return null;

    return (
        <div className="snow" aria-hidden="true">
            {copos.map((copo) => (
                <span
                    key={copo.id}
                    className="snowflake"
                    style={{
                        left: `${copo.left}%`,
                        width: `${copo.tamano}px`,
                        height: `${copo.tamano}px`,
                        opacity: copo.opacidad,
                        animationDuration: `${copo.duracion}s`,
                        animationDelay: `${copo.retardo}s`,
                        "--drift": `${copo.deriva}px`
                    }}
                />
            ))}
        </div>
    );
}
