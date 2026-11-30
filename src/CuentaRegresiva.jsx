
import { useState, useEffect } from "react";

function CuentaRegresiva() {

    const calcularTiempo = () => {
        const navidad = new Date("2026-12-25T00:00:00");
        const ahora = new Date();

        const diferencia = navidad - ahora;

        if (diferencia <= 0) {
            return { dias: 0, horas: 0, minutos: 0, segundos: 0 };
        }

        return {
            dias: Math.floor(diferencia / (1000 * 60 * 60 * 24)),
            horas: Math.floor((diferencia / (1000 * 60 * 60)) % 24),
            minutos: Math.floor((diferencia / (1000 * 60)) % 60),
            segundos: Math.floor((diferencia / 1000) % 60)
        };
    };

    const [tiempo, setTiempo] = useState(calcularTiempo);

    useEffect(() => {
        const intervalo = setInterval(() => {
            setTiempo(calcularTiempo());
        }, 1000);

        return () => clearInterval(intervalo);
    }, []);

    return (
        <div className="cuenta">
            <h2>🎄 Cuenta regresiva para Navidad 🎄</h2>

            <div className="tiempo">
                <div>{tiempo.dias}<span>Días</span></div>
                <div>{tiempo.horas}<span>Horas</span></div>
                <div>{tiempo.minutos}<span>Minutos</span></div>
                <div>{tiempo.segundos}<span>Segundos</span></div>
            </div>
        </div>
    );
}

export default CuentaRegresiva;
