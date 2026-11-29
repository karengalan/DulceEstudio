import { useEffect, useState } from 'react'

export default function BotonTema() {
    const [tema, setTema] = useState(() => {
        return localStorage.getItem('dulce-estudio-tema') === 'oscuro'
            ? 'oscuro'
            : 'claro'
    })

    useEffect(() => {
        document.documentElement.classList.toggle('dark', tema === 'oscuro')
        localStorage.setItem('dulce-estudio-tema', tema)
    }, [tema])

    function cambiarTema() {
        setTema(tema === 'oscuro' ? 'claro' : 'oscuro')
    }

    return (
        <button
            type="button"
            onClick={cambiarTema}
            aria-pressed={tema === 'oscuro'}
            aria-label="Modo oscuro"
            title={tema === 'oscuro' ? 'Activar modo claro' : 'Activar modo oscuro'}
            className="group flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-titulo bg-panel shadow-sm transition-colors hover:bg-categoria focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
        >
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-8 w-8 transition-transform duration-200 group-hover:rotate-12 group-hover:scale-110 motion-reduce:transform-none motion-reduce:transition-none"
            >
                <path
                    d="M12 3a9 9 0 1 0 9 9 4.5 4.5 0 0 1-4.5-4.5A4.5 4.5 0 0 1 12 3Z"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                    className="fill-[#F5B700] stroke-titulo dark:fill-[#6B3E26]"
                />

                <g className= "fill-[#5C3422] dark:fill-texto">
                    <circle cx="8" cy="8" r="1" />
                    <circle cx="7" cy="14" r="1" />
                    <circle cx="12" cy="12" r="1.2" />
                    <circle cx="12" cy="17" r="1" />
                    <circle cx="17" cy="15" r="1" />
                </g>
            </svg>
        </button>
    )
}