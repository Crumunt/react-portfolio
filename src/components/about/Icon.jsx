export default function Icon({ src, alt = 'Tool Icon' }) {
    return (
        <div className="flex justify-center items-center p-2 overflow-visible max-h-32 sm:max-h-48 md:max-h-64 border-2 border-white/40 rounded-lg bg-white/20 backdrop-blur-lg shadow-xl hover:shadow-2xl">
            <img
                src={src}
                className="p-4 sm:p-5 md:p-4 transition-shadow duration-300"
                alt={alt}
            />
        </div>
    )
}
