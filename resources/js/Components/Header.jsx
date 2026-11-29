import logo from '../assets/img/logo.webp'
import { Link, usePage } from '@inertiajs/react'
import BotonTema from './BotonTema.jsx'

function Header() {
    const { auth } = usePage().props

    return (
        <header className="border-b border-titulo bg-cabecera text-texto">
            <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-4 md:flex-row md:items-center md:justify-between">

                <div className="flex items-center gap-3">
                    <img
                        src={logo}
                        alt="Logo de Dulce Estudio"
                        className="h-16 w-16 object-contain dark:invert"
                    />

                    <h1 className="text-3xl font-semibold">
                        Dulce Estudio
                    </h1>
                </div>

                <nav
                    aria-label="Navegación principal"
                    className="flex flex-wrap items-center gap-2"
                >
                    <BotonTema />
                    <button
                        type="button"
                        className="rounded-lg px-3 py-2 font-semibold transition-colors hover:bg-panel focus-visible:outline-2 focus-visible:outline-foco"
                    >
                        Inicio
                    </button>

                    <button
                        type="button"
                        className="rounded-lg px-3 py-2 font-semibold transition-colors hover:bg-panel focus-visible:outline-2 focus-visible:outline-foco"
                    >
                        Eventos
                    </button>

                    <button
                        type="button"
                        className="rounded-lg px-3 py-2 font-semibold transition-colors hover:bg-panel focus-visible:outline-2 focus-visible:outline-foco"
                    >
                        Favoritos
                    </button>

                    {auth.user ? (
                        <>
                            <Link
                                href="/dashboard"
                                className="rounded-lg px-3 py-2 font-semibold transition-colors hover:bg-panel focus-visible:outline-2 focus-visible:outline-foco"
                            >
                                Mis talleres
                            </Link>
                            <span className="px-3 py-2 font-semibold">
                                Hola, {auth.user.name}
                            </span>

                            <Link
                                href="/logout"
                                method="post"
                                as="button"
                                className="rounded-lg bg-accion px-4 py-2 font-semibold text-texto-accion transition-colors hover:bg-accion-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
                            >
                                Cerrar sesión
                            </Link>
                        </>
                    ) : (
                        <Link
                            href="/login"
                            className="rounded-lg bg-accion px-4 py-2 font-semibold text-texto-accion transition-colors hover:bg-accion-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
                        >
                            Iniciar sesión
                        </Link>
                    )}
                </nav>

            </div>
        </header>
    )
}

export default Header