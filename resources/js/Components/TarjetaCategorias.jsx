function TarjetaCategorias({
    categoria,
    seleccionada,
    onSeleccionar,
}) {
    const colores = seleccionada
        ? 'bg-accion text-texto-accion hover:bg-accion-hover'
        : 'bg-categoria text-texto hover:bg-cabecera'

    return (
        <button
            type="button"
            onClick={() => onSeleccionar(categoria)}
            aria-pressed={seleccionada}
            className={`w-full rounded-xl border border-borde px-5 py-4 text-center font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco ${colores}`}
        >
            {categoria}
        </button>
    )
}

export default TarjetaCategorias