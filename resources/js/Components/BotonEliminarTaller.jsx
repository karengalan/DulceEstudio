import { useRef } from 'react'
import { useForm } from '@inertiajs/react'

export default function BotonEliminarTaller({ evento }) {
    const dialogo = useRef(null)
    const idTitulo = 'eliminar-taller-' + evento.id
    const { delete: eliminar, processing } = useForm()

    function confirmarEliminacion() {
        eliminar(`/dashboard/talleres/${evento.id}`, {
            preserveScroll: true,
            onSuccess: () => dialogo.current?.close(),
        })
    }

    return (
        <>
            <button
                type="button"
                onClick={() => dialogo.current.showModal()}
                className="rounded-lg border border-error px-4 py-2 font-semibold text-error hover:bg-error-suave focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
            >
                Eliminar taller
            </button>

            <dialog
                ref={dialogo}
                aria-labelledby={idTitulo}
                className="m-auto w-[90%] max-w-md rounded-2xl bg-panel p-6 text-texto shadow-xl backdrop:bg-black/50"
            >
                <h2
                    id={idTitulo}
                    className="text-2xl font-semibold text-titulo"
                >
                    Eliminar taller
                </h2>

                <p className="mt-4">
                    ¿Querés eliminar el taller «{evento.title}»?
                </p>

                <div className="mt-6 flex flex-wrap justify-end gap-3">
                    <button
                        type="button"
                        onClick={() => dialogo.current.close()}
                        disabled={processing}
                        className="rounded-lg bg-accion px-4 py-2 font-semibold text-texto-accion hover:bg-accion-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
                    >
                        Cancelar
                    </button>

                    <button
                        type="button"
                        onClick={confirmarEliminacion}
                        disabled={processing}
                        className="rounded-lg bg-error px-4 py-2 font-semibold text-texto-accion hover:bg-error-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco disabled:cursor-wait disabled:opacity-60"
                    >
                        {processing ? 'Eliminando...' : 'Eliminar'}
                    </button>
                </div>
            </dialog>
        </>
    )
}