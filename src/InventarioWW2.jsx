import { useState, useRef, useEffect } from "react";
import ComponenteTabla from "./componente_tabla"; 
import ComponenteClima from "./ComponenteClima";
import { v4 as uuid } from 'uuid';

const KEY = "ww2-inventario-vehiculos";

function InventarioWW2() {
    const [vehiculos, setVehiculos] = useState(JSON.parse(localStorage.getItem(KEY)) || []);
    const [idEditando, setIdEditando] = useState(null);

    const nombreRef = useRef();
    const fabricanteRef = useRef();
    const nacionalidadRef = useRef();
    const rolRef = useRef();
    const bajasRef = useRef();
    const estadoRef = useRef();

    useEffect(() => {
        localStorage.setItem(KEY, JSON.stringify(vehiculos));
    }, [vehiculos]);

    const guardarVehiculo = (e) => {
        e.preventDefault();
        const nombre = nombreRef.current.value;
        const fabricante = fabricanteRef.current.value;
        const nacionalidad = nacionalidadRef.current.value;
        const rol = rolRef.current.value;
        const bajas = bajasRef.current.value;
        const estado = estadoRef.current.value;

        if (nombre === '' || fabricante === '' || nacionalidad === '' || rol === '' || estado === '') return;

        if (idEditando) {
            const nuevosVehiculos = vehiculos.map(v => v.id === idEditando ? { ...v, nombre, fabricante, nacionalidad, rol, bajas, estado } : v);
            setVehiculos(nuevosVehiculos);
            setIdEditando(null);
        } else {
            setVehiculos([...vehiculos, { id: uuid(), nombre, fabricante, nacionalidad, rol, bajas, estado }]);
        }
        e.target.reset();
    };

    const eliminarVehiculo = (id) => setVehiculos(vehiculos.filter((v) => v.id !== id));

    const activarEdicion = (vehiculo) => {
        setIdEditando(vehiculo.id);
        nombreRef.current.value = vehiculo.nombre;
        fabricanteRef.current.value = vehiculo.fabricante;
        nacionalidadRef.current.value = vehiculo.nacionalidad;
        rolRef.current.value = vehiculo.rol;
        bajasRef.current.value = vehiculo.bajas;
        estadoRef.current.value = vehiculo.estado;
    };

    return (
        <div className="container mt-4 text-start">
            <h1 className="text-center mb-4"><i className="bi bi-shield-shaded"></i> Registro de Combate WW2</h1>
            <div className="row g-4">
                <div className="col-md-4">
                    <ComponenteClima />
                    <div className="card shadow-sm">
                        <div className="card-header bg-secondary text-white fw-bold">
                            {idEditando ? "Modificar" : "Registrar"}
                        </div>
                        <div className="card-body">
                            <form onSubmit={guardarVehiculo}>
                                <div className="mb-2"><label className="form-label text-dark small fw-bold">Nombre</label><input ref={nombreRef} type="text" className="form-control form-control-sm" required /></div>
                                <div className="mb-2"><label className="form-label text-dark small fw-bold">Fabricante</label><input ref={fabricanteRef} type="text" className="form-control form-control-sm" required /></div>
                                <div className="mb-2"><label className="form-label text-dark small fw-bold">Nacionalidad</label><select ref={nacionalidadRef} className="form-select form-select-sm" required><option value="">Seleccione...</option><option value="Reino Unido 🇬🇧">Reino Unido 🇬🇧</option><option value="Alemania 🇩🇪">Alemania 🇩🇪</option><option value="Estados Unidos 🇺🇸">Estados Unidos 🇺🇸</option><option value="Unión Soviética ☭">Unión Soviética ☭</option><option value="Japón 🇯🇵">Japón 🇯🇵</option></select></div>
                                <div className="mb-2"><label className="form-label text-dark small fw-bold">Rol</label><input ref={rolRef} type="text" className="form-control form-control-sm" required /></div>
                                <div className="mb-2"><label className="form-label text-dark small fw-bold">Bajas</label><input ref={bajasRef} type="number" className="form-control form-control-sm" required /></div>
                                <div className="mb-3"><label className="form-label text-dark small fw-bold">Estado</label><select ref={estadoRef} className="form-select form-select-sm" required><option value="">Seleccione...</option><option value="En servicio">En servicio</option><option value="Servicio limitado">Servicio limitado</option><option value="Prototipo en combate">Prototipo en combate</option><option value="Prototipo">Prototipo</option><option value="Capturado / Re-nacionalizado">Capturado / Re-nacionalizado</option></select></div>
                                <button type="submit" className={`btn w-100 btn-sm ${idEditando ? "btn-warning" : "btn-primary"}`}>{idEditando ? "Actualizar" : "Añadir"}</button>
                            </form>
                        </div>
                    </div>
                </div>
                <div className="col-md-8">
                    <ComponenteTabla listaVehiculos={vehiculos} onEliminar={eliminarVehiculo} onEditar={activarEdicion} />
                </div>
            </div>
        </div>
    );
}

export default InventarioWW2;