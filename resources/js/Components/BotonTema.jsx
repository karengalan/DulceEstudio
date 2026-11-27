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
            aria-label={tema === 'oscuro' ? 'Activar modo claro' : 'Activar modo oscuro'}
            className="rounded-lg border border-[#754075] bg-[#F8F1F8] px-3 py-2 font-semibold text-[#242423] hover:bg-[#BFD8C2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#21694E] dark:border-[#BD93BD] dark:bg-[#302536] dark:text-[#F8F1F8] dark:hover:bg-[#44324B]"
        >
            {tema === 'oscuro' ? 'Modo claro' : 'Modo oscuro'}
        </button>
    )
}