export default function ErrorCampo({ mensaje }) {
    if (!mensaje) {
        return null
    }

    return (
        <p role="alert" className="mt-1 text-sm text-error">
            {mensaje}
        </p>
    )
}