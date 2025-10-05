import Section from "../Section";
import ProjectGrid from "./ProjectGrid";


export default function Projects() {
    const url = '/assets/Projects';
    const projects = [
        {
            title: "KeenPass - Automatic Number Plate Recognition",
            description: "A Capstone project focused on automatic number plate recognition (ANPR) for automated vehicle identification and traffic monitoring.",
            imageUrl: `${url}/KeenPass.jpg`,
            projectUrl: "https://example.com/project-one",
        },
        {
            title: "Online Learning Management System",
            description: "A learning management system (LMS) developed with PHP and JQuery AJAX for managing online courses, tracking student progress, and facilitating teacher-student interactions.",
            imageUrl: `${url}/LMS.jpg`,
            projectUrl: "https://example.com/project-two",
        },
        {
            title: "Java Dungeon Game",
            description: "A 2D pixelated dungeon RPG game built with Java, featuring combat mechanics, inventory management, and level progression.",
            imageUrl: `${url}/dungeon.jpg`,
            projectUrl: "https://example.com/project-three",
        },
        {
            title: "GameSpace - Online Game Shopping Store",
            description: "An online game shopping platform similar to Steam, built with PHP. Users can purchase games for multiple platforms and track their gaming achievements.",
            imageUrl: `${url}/gamespace.png`,
            projectUrl: "https://example.com/project-four",
        },
        {
            title: "PMSDEC - Project Management System for Developers and Engineers",
            description: "A Laravel-based CMS designed for construction firms, helping track project progress and locations, manage tasks, and collaborate between teams.",
            imageUrl: `${url}/PMSDEC.png`,
            projectUrl: "https://example.com/project-five",
        },
        {
            title: "Bank Management System",
            description: "A banking management system built in C that allows admins to manage user accounts, and enables users to perform basic banking functions like withdrawals, deposits, and loans.",
            imageUrl: `${url}/Bank.jpg`,
            projectUrl: "https://example.com/project-six",
        },
    ];

    return (
        <Section sectionID={"projects"}>
            <h1 className="mt-10 mb-4 text-center text-4xl font-extrabold leading-none tracking-tight text-gray-900 md:text-5xl lg:text-6xl">Projects</h1>
            <ProjectGrid projects={projects} />
        </Section>
    );
}