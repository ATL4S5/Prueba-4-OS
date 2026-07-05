import { useState, useEffect } from 'react';

function ComponenteClima() {
    const [clima, setClima] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch('https://api.open-meteo.com/v1/forecast?latitude=-36.6087&longitude=-72.1028&current_weather=true')
            .then((res) => {
                if (!res.ok) throw new Error("Error");
                return res.json();
            })
            .then((data) => {
                setClima(data.current_weather);
                setCargando(false);
            })
            .catch(() => {
                setError("Error");
                setCargando(false);
            });
    }, []);

    if (cargando) return <div className="text-muted small">Consultando...</div>;
    if (error) return <div className="text-danger small">{error}</div>;
    if (!clima) return null;

    return (
        <div className="card border-0 shadow-sm bg-light mb-3">
            <div className="card-body p-2 text-center">
                <h6 className="card-title text-primary m-0"><i className="bi bi-cloud-sun"></i> Clima en el frente</h6>
                <p className="card-text fw-bold m-0" style={{ fontSize: '1.2rem' }}>{clima.temperature}°C</p>
            </div>
        </div>
    );
}

export default ComponenteClima;