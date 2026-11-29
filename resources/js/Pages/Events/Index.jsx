import { useState } from 'react'
import Header from '../../Components/Header.jsx'
import Hero from '../../Components/Hero.jsx'
import ListaCategorias from '../../Components/ListaCategorias.jsx'
import Buscador from '../../Components/Buscador.jsx'
import ListaEventos from '../../Components/ListaEventos.jsx'
import Footer from '../../Components/Footer.jsx'
import { router, useForm } from '@inertiajs/react'
import Paginacion from '../../Components/Paginacion.jsx'
import FiltrosAvanzados from '../../Components/FiltrosAvanzados.jsx'

export default function Index({ events, categorias, filtros }) {
    const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(filtros.categoria)
    const [busqueda, setBusqueda] = useState(filtros.busqueda)
    const {
        data: rangos,
        setData: cambiarRango,
        get,
        transform,
        errors,
        processing,
        clearErrors,
    } = useForm({
        precio_min: filtros.precio_min ?? '',
        precio_max: filtros.precio_max ?? '',
        fecha_desde: filtros.fecha_desde ?? '',
        fecha_hasta: filtros.fecha_hasta ?? '',
    })

    function aplicarRangos(evento) {
        evento.preventDefault()

        transform((datos) => ({
            ...datos,
            busqueda,
            categoria: categoriaSeleccionada,
        }))

        get('/eventos', {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        })
    }

    function limpiarRangos() {
        cambiarRango({
            precio_min: '',
            precio_max: '',
            fecha_desde: '',
            fecha_hasta: '',
        })
        clearErrors()

        router.get('/eventos', {
            busqueda,
            categoria: categoriaSeleccionada,
        }, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        })
    }

    function aplicarFiltros(nuevaBusqueda, nuevaCategoria) {
        router.get('/eventos', {
            ...rangos,
            busqueda: nuevaBusqueda,
            categoria: nuevaCategoria,
        }, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        })
    }

    function cambiarBusqueda(valor) {
        setBusqueda(valor)
        aplicarFiltros(valor, categoriaSeleccionada)
    }

    function cambiarCategoria(valor) {
        setCategoriaSeleccionada(valor)
        aplicarFiltros(busqueda, valor)
    }

    return (
        <>
            <Header />

            <main className="space-y-8 px-6 py-8">
                <Hero />

                <section
                    aria-label="Filtros de talleres"
                    className="mx-auto max-w-6xl space-y-6 rounded-2xl border border-borde-suave bg-panel p-5 sm:p-6"
                >
                    <ListaCategorias
                        categorias={['Todos', ...categorias]}
                        categoriaSeleccionada={categoriaSeleccionada}
                        onSeleccionarCategoria={cambiarCategoria}
                    />

                    <Buscador
                        busqueda={busqueda}
                        onCambiarBusqueda={cambiarBusqueda}
                    />



                    <FiltrosAvanzados
                        valores={rangos}
                        onCambiar={cambiarRango}
                        onAplicar={aplicarRangos}
                        onLimpiar={limpiarRangos}
                        errores={errors}
                        procesando={processing}
                    />
                </section>

                <ListaEventos eventos={events.data} />

                <Paginacion paginacion={events} />
            </main>

            <Footer />
        </>
    )
}