import GridImage from '../assets/grid.svg';

export default function Section({ children, isAlter = false, sectionID = null }) {
    const BG_COLOR = isAlter ? 'bg-gray-900' : 'bg-white';
    return (
        <section className={`relative w-full min-h-screen overflow-hidden ${BG_COLOR}`} id={sectionID !== null ? sectionID : ''}>
            {isAlter && (
                <div className="absolute inset-0 bg-repeat bg-center opacity-50" style={{ backgroundImage: `url(${GridImage})` }} />
            )}
            {children}
        </section>

    )
}