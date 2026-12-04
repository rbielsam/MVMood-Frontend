import { useContext, useEffect, useState } from "react";
import { LanguageContext } from "../../contexts/language.context";
import { useAdmin } from "../../hooks/useAdmin";

export default function AdminAppearance() {

    const { lang } = useContext(LanguageContext);
    const language = lang.Admin;

    const { cargarConfiguracion, guardarConfiguracion, error, message, cargando } = useAdmin();

    const [nieve, setNieve] = useState(false);
    const [cargado, setCargado] = useState(false);

    useEffect(() => {
        const cargar = async () => {
            const respuesta = await cargarConfiguracion();

            if (!respuesta?.error) {
                setNieve(Boolean(respuesta.nieve));
                setCargado(true);
            }
        };

        cargar();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const cambiarNieve = async (event) => {
        const nuevo = event.target.checked;
        const anterior = nieve;

        setNieve(nuevo);

        const respuesta = await guardarConfiguracion({ nieve: nuevo });

        if (respuesta?.error) {
            setNieve(anterior);
            return;
        }

        window.dispatchEvent(new CustomEvent("mvmood:nieve", {
            detail: { nieve: nuevo }
        }));
    };

    return (
        <section className="admin-section">
            <div className="admin-card">
                <h3>{language.snow_title}</h3>
                <p className="admin-hint">{language.snow_description}</p>

                {error && <p className="error">{error}</p>}
                {message && <p className="message">{message}</p>}

                <label className="admin-check">
                    <input
                        type="checkbox"
                        checked={nieve}
                        onChange={cambiarNieve}
                        disabled={!cargado || cargando}
                    />
                    <span>{nieve ? language.snow_active : language.snow_inactive}</span>
                </label>
            </div>
        </section>
    );
}
