function Buscador({ busqueda, onCambiarBusqueda }) {
    return (
        <div className="mx-auto max-w-6xl space-y-2">
            <label
                htmlFor="busqueda-eventos"
                className="block font-bold text-texto"
            >
                Buscar talleres y actividades
            </label>

            <input
                id="busqueda-eventos"
                type="search"
                placeholder="Por ejemplo: macarons"
                value={busqueda}
                onChange={(e) => onCambiarBusqueda(e.target.value)}
                className="w-full rounded-xl border border-borde bg-tarjeta px-4 py-3 text-texto placeholder:text-suave focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
            />
        </div>
    )
}

export default Buscador