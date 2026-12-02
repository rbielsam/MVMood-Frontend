import { useContext, useEffect, useRef, useState } from "react";
import { LanguageContext } from "../contexts/language.context";
import { UserContext } from "../contexts/user.context";
import Button from "./Button";

export default function DemoCard() {

    const { lang } = useContext(LanguageContext);
    const language = lang.Demo;
    const { loginDemo } = useContext(UserContext);

    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState("");
    const intentoAutomatico = useRef(false);

    const entrar = async () => {
        if (cargando) return;

        setCargando(true);
        setError("");

        const resultado = await loginDemo();

        if (resultado?.ok) {
            return;
        }

        if (resultado?.status === 429) {
            setError(language.card_rate_limited);
        } else if (resultado?.status === 403) {
            setError(language.card_unavailable);
        } else {
            setError(language.card_error);
        }

        setCargando(false);
    };

    useEffect(() => {
        const parametros = new URLSearchParams(window.location.search);

        if (parametros.get("demo") !== "1" || intentoAutomatico.current) {
            return;
        }

        intentoAutomatico.current = true;
        window.history.replaceState({}, "", window.location.pathname);
        entrar();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <section className="demo-card" aria-labelledby="demo-card-title">
            <h2 id="demo-card-title">{language.card_title}</h2>
            <p>{language.card_text}</p>

            {error && <p className="error">{error}</p>}

            <Button type="button" onClick={entrar} disabled={cargando}>
                {cargando ? language.card_loading : language.card_button}
            </Button>

            <p className="demo-card-note">{language.card_note}</p>
        </section>
    );
}
