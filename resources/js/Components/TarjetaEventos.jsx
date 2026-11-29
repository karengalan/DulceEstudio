import { Link } from '@inertiajs/react'
import { formatearFecha, formatearPrecio } from '../utils/format.js'

function TarjetaEvento({ evento }) {
    const fechaVisible = formatearFecha(evento.date)
    const precioVisible = formatearPrecio(evento.price)
    return (
        <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-borde-suave bg-tarjeta text-texto shadow-sm">
            <img
                src={evento.image}
                alt={evento.title}
                className="h-52 w-full object-cover"
            />

            <div className="flex flex-1 flex-col items-start gap-4 p-5">
                <span className="inline-block rounded-full bg-categoria px-3 py-1 text-sm font-semibold">
                    {evento.category}
                </span>

                <h3 className="text-2xl font-semibold text-titulo">
                    {evento.title}
                </h3>

                <div className="space-y-2">
                    <p>
                        <strong>Fecha:</strong> {fechaVisible}
                    </p>

                    <p>
                        <strong>Ubicación:</strong> {evento.location}
                    </p>

                    <p className="text-lg font-bold">
                        Precio: ${precioVisible}
                    </p>
                </div>

                <Link
                    href={`/eventos/${evento.id}`}
                    className="mt-auto w-full rounded-lg bg-accion px-4 py-3 text-center font-bold text-texto-accion transition-colors hover:bg-accion-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
                >
                    Ver evento
                </Link>
            </div>
        </article>
    )
}

export default TarjetaEvento