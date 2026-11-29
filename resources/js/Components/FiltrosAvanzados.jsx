import ErrorCampo from './ErrorCampo.jsx'

export default function FiltrosAvanzados({
    valores,
    onCambiar,
    onAplicar,
    onLimpiar,
    errores,
    procesando,
}) {
    const campos = [
        { nombre: 'precio_min', etiqueta: 'Precio mínimo ($)', tipo: 'number' },
        { nombre: 'precio_max', etiqueta: 'Precio máximo ($)', tipo: 'number' },
        { nombre: 'fecha_desde', etiqueta: 'Fecha desde', tipo: 'date' },
        { nombre: 'fecha_hasta', etiqueta: 'Fecha hasta', tipo: 'date' },
    ]

    function mostrarFecha(valor) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) {
            return valor
        }

        const [anio, mes, dia] = valor.split('-')
        return `${dia}/${mes}/${anio}`
    }

    function prepararFecha(texto) {
        const numeros = texto.replace(/\D/g, '').slice(0, 8)

        let fechaVisible = numeros.slice(0, 2)

        if (numeros.length > 2) {
            fechaVisible += '/' + numeros.slice(2, 4)
        }

        if (numeros.length > 4) {
            fechaVisible += '/' + numeros.slice(4, 8)
        }

        if (numeros.length === 8) {
            const dia = numeros.slice(0, 2)
            const mes = numeros.slice(2, 4)
            const anio = numeros.slice(4, 8)

            return `${anio}-${mes}-${dia}`
        }

        return fechaVisible
    }

    return (
        <section className="mx-auto max-w-6xl rounded-2xl border border-borde-suave bg-panel p-5">
            <h2 className="text-2xl font-semibold text-titulo">
                Filtrar por precio y fecha
            </h2>

            <form onSubmit={onAplicar} className="mt-4 space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {campos.map(({ nombre, etiqueta, tipo }) => (
                        <div key={nombre}>
                            <label
                                htmlFor={`filtro-${nombre}`}
                                className="block font-semibold"
                            >
                                {etiqueta}
                            </label>

                            <input
                                id={`filtro-${nombre}`}
                                name={nombre}
                                type={tipo === 'date' ? 'text' : tipo}
                                inputMode={tipo === 'date' ? 'numeric' : 'decimal'}
                                placeholder={tipo === 'date' ? 'dd/mm/aaaa' : undefined}
                                maxLength={tipo === 'date' ? 10 : undefined}
                                value={
                                    tipo === 'date'
                                        ? mostrarFecha(valores[nombre])
                                        : valores[nombre]
                                }
                                onChange={(evento) =>
                                    onCambiar(nombre, tipo === 'date'
                                        ? prepararFecha(evento.target.value)
                                        : evento.target.value
                                    )
                                }
                                min={tipo === 'number' ? 0 : undefined}
                                step={tipo === 'number' ? '0.01' : undefined}
                                className="mt-2 w-full rounded-lg border border-borde bg-tarjeta px-3 py-2 text-texto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
                            />

                            <ErrorCampo mensaje={errores[nombre]} />
                        </div>
                    ))}
                </div>

                <div className="flex flex-wrap gap-3">
                    <button
                        type="submit"
                        disabled={procesando}
                        className="rounded-lg bg-accion px-4 py-2 font-semibold text-texto-accion hover:bg-accion-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco disabled:cursor-wait disabled:opacity-60"
                    >
                        {procesando ? 'Aplicando...' : 'Aplicar filtros'}
                    </button>

                    <button
                        type="button"
                        onClick={onLimpiar}
                        disabled={procesando}
                        className="rounded-lg border border-borde px-4 py-2 font-semibold text-enlace focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco disabled:opacity-60"
                    >
                        Limpiar rangos
                    </button>
                </div>
            </form>
        </section>
    )
}