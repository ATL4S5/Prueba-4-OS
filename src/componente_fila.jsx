function ComponenteFila({ vehiculo, onEliminar, onEditar }) {
    const { id, nombre, fabricante, nacionalidad, rol, bajas, estado } = vehiculo;

    return (
        <tr>
            <td><strong>{nombre}</strong></td>
            <td>{fabricante}</td>
            <td>{nacionalidad}</td>
            <td><span className="badge bg-secondary">{rol}</span></td>
            <td>{Number(bajas).toLocaleString()}</td>
            <td>
                <span className={`badge ${
                    estado === "En servicio" ? "bg-success" : 
                    estado === "Prototipo en combate" ? "bg-danger" : 
                    estado === "Capturado / Re-nacionalizado" ? "bg-warning text-dark" : "bg-dark"
                }`}>
                    {estado}
                </span>
            </td>
            <td className="text-center">
                <button 
                    onClick={() => onEditar(vehiculo)} 
                    className="btn btn-warning btn-sm me-2" 
                    title="Editar vehículo"
                >
                    <i className="bi bi-pencil-square"></i>
                </button>
                <button 
                    onClick={() => onEliminar(id)} 
                    className="btn btn-danger btn-sm" 
                    title="Eliminar vehículo"
                >
                    <i className="bi bi-trash"></i>
                </button>
            </td>
        </tr>
    );
}

export default ComponenteFila;