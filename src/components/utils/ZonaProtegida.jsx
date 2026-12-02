import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { LanguageContext } from "../../contexts/language.context";
import { UserContext } from "../../contexts/user.context";
import { puedeVerZona, rutaPorDefecto } from "../../utils/permisos";

export default function ZonaProtegida({ zona, children }) {

    const { user } = useContext(UserContext);
    const { lang } = useContext(LanguageContext);

    if (!user?.id) {
        return null;
    }

    if (puedeVerZona(user, zona)) {
        return children;
    }

    const destino = rutaPorDefecto(user);

    if (destino) {
        return <Navigate to={destino} replace />;
    }

    return <p className="error">{lang.Demo.noZones}</p>;
}
