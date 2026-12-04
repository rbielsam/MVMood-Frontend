import { useEffect, useMemo, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;
const CANTIDAD_COPOS = 24;

function crearCopos() {
    return Array.from({ length: CANTIDAD_COPOS }, (_, indice) => ({
        id: indice,
        left: Math.random() * 100,
        tamano: 10 + Math.random() * 12,
        duracion: 12 + Math.random() * 12,
        retardo: -Math.random() * 24,
        deriva: (Math.random() - 0.5) * 140,
        opacidad: 0.45 + Math.random() * 0.5,
        giro: 10 + Math.random() * 12,
        sentido: indice % 2 === 0 ? "normal" : "reverse",
        dorado: indice % 5 === 0
    }));
}

function CopoNieve({ giro, sentido }) {
    return (
        <svg
            className="snowflake-icon"
            viewBox="0 0 24 24"
            style={{
                animationDuration: `${giro}s`,
                animationDirection: sentido
            }}
        >
            <g
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
            >
                {[0, 60, 120, 180, 240, 300].map((angulo) => (
                    <g key={angulo} transform={`rotate(${angulo} 12 12)`}>
                        <line x1="12" y1="12" x2="12" y2="2" />
                        <line x1="12" y1="5.6" x2="9.7" y2="3.1" />
                        <line x1="12" y1="5.6" x2="14.3" y2="3.1" />
                        <line x1="12" y1="9" x2="10.2" y2="7.2" />
                        <line x1="12" y1="9" x2="13.8" y2="7.2" />
                    </g>
                ))}
                <circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none" />
            </g>
        </svg>
    );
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
                    className={`snowflake${copo.dorado ? " snowflake--dorado" : ""}`}
                    style={{
                        left: `${copo.left}%`,
                        width: `${copo.tamano}px`,
                        height: `${copo.tamano}px`,
                        opacity: copo.opacidad,
                        animationDuration: `${copo.duracion}s`,
                        animationDelay: `${copo.retardo}s`,
                        "--drift": `${copo.deriva}px`
                    }}
                >
                    <CopoNieve giro={copo.giro} sentido={copo.sentido} />
                </span>
            ))}
        </div>
    );
}
