import ProjectCard from "./ProjectCard";

export default function ProjectGrid({ projects }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 relative z-10 flex flex-col items-center justify-center min-h-screen px-4 mx-auto max-w-screen-xl text-center gap-16 py-8">
            {projects.map((project, index) => (
                <ProjectCard
                    key={index}
                    title={project.title}
                    description={project.description}
                    imageUrl={project.imageUrl}
                    projectUrl={project.projectUrl}
                />
            ))}
        </div>
    );
}
