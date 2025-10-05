export default function ProjectCard({ imageUrl, title, description, projectUrl }) {
    return (
        <div className="max-w-xs bg-white rounded-lg shadow-xl overflow-hidden relative">
            <img
                src={imageUrl}
                alt={title}
                className="w-full h-48 object-cover"
            />

            <div className="p-4">
                <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
                <p className="mt-2 mb-4 text-gray-600">{description}</p>

                <a
                    href={projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-5 py-2.5 text-sm font-medium text-white bg-purple-700 rounded-lg 
                     hover:bg-purple-800 focus:outline-none focus:ring-4 focus:ring-purple-300 
                     dark:bg-purple-600 dark:hover:bg-purple-700 dark:focus:ring-purple-900"
                >
                    View Project
                </a>
            </div>
        </div>
    );
}
