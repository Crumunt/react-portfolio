export default function Label({htmlFor = null, label = 'default'}) {
    return (
        <label htmlFor={htmlFor} className="block text-white text-sm font-medium mb-2">{label}</label>
    )
}