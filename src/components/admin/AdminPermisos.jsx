import { useContext, useState } from "react";
import Button from "../Button";
import { LanguageContext } from "../../contexts/language.context";
import { useAdmin } from "../../hooks/useAdmin";
import { ZONAS } from "../../utils/permisos";

export default function AdminPermisos({ usuario, onClose, onSaved }) {

    const { lang } = useContext(LanguageContext);
    const language = lang.Admin;

    const { actualizarPermisos, error, cargando, limpiarFeedback } = useAdmin();

    const [escritura, setEscritura] = useState(usuario.permisos?.escritura === true);
    const [zonas, setZonas] = useState(usuario.permisos?.zonas ?? ZONAS);

    const nombreZona = (zona) => language[`zona_${zona}`] ?? zona;

    const toggleZona = (zona) => {
        setZonas((prev) => (
            prev.includes(zona)
                ? prev.filter((item) => item !== zona)
                : [...prev, zona]
        ));
    };

    const guardar = async () => {
        limpiarFeedback();

        const respuesta = await actualizarPermisos(usuario.id, { escritura, zonas });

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
                    <h3>{language.permissions_of} {usuario.nickname}</h3>
                    <button type="button" className="modal-close" onClick={onClose}>×</button>
                </div>

                {error && <p className="error">{error}</p>}

                <p className="admin-hint">{language.demo_hint}</p>

                <label className="admin-check">
                    <input
                        type="checkbox"
                        checked={escritura}
                        onChange={(event) => setEscritura(event.target.checked)}
                    />
                    <span>{language.writing}</span>
                </label>

                <fieldset className="admin-fieldset">
                    <legend>{language.zones}</legend>
                    <div className="admin-checks">
                        {ZONAS.map((zona) => (
                            <label key={zona} className="admin-check">
                                <input
                                    type="checkbox"
                                    checked={zonas.includes(zona)}
                                    onChange={() => toggleZona(zona)}
                                />
                                <span>{nombreZona(zona)}</span>
                            </label>
                        ))}
                    </div>
                </fieldset>

                <div className="form-actions">
                    <Button onClick={guardar} disabled={cargando}>{language.save}</Button>
                    <Button className="buttonCancel" onClick={onClose}>{language.cancel}</Button>
                </div>
            </div>
        </div>
    );
}
