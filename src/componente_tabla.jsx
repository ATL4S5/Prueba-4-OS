import ComponenteFila from "./componente_fila";

function ComponenteTabla({ listaVehiculos, onEliminar, onEditar }) {
    return (
        <div className="card shadow-sm">
            <div className="card-header bg-dark text-white fw-bold">
                <i className="bi bi-list-task"></i> Inventario de Despliegue en el Frente
            </div>
            <div className="card-body p-0">
                {listaVehiculos.length === 0 ? (
                    <div className="p-3 text-center text-muted">
                        No hay vehículos registrados en este sector del frente.
                    </div>
                ) : (
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="table-dark">
                                <tr>
                                    <th>Nombre</th>
                                    <th>Fabricante</th>
                                    <th>Nacionalidad</th>
                                    <th>Rol</th>
                                    <th>Bajas</th>
                                    <th>Estado</th>
                                    <th className="text-center" style={{ width: "120px" }}>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {listaVehiculos.map((vehiculo) => (
                                    <ComponenteFila 
                                        key={vehiculo.id} 
                                        vehiculo={vehiculo} 
                                        onEliminar={onEliminar} 
                                        onEditar={onEditar} 
                                    />
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ComponenteTabla;