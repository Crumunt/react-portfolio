import { Link } from 'react-scroll';

export default function NavLink({ navTarget = 'hero', navName = 'Nav', isActive = false }) {
    const baseClass = "block py-2 px-3 rounded-sm md:p-0 cursor-pointer";
    const activeClass = "text-white bg-blue-700 md:bg-transparent md:text-blue-700 md:dark:text-blue-500";
    const inactiveClass = "text-gray-900 md:hover:bg-transparent md:hover:text-cyan-700";

    return (
        <li>
            <Link
                to={navTarget}
                smooth={true}
                duration={500}
                spy={true}
                offset={-50}
                className={`${baseClass} ${isActive ? activeClass : inactiveClass}`}
                activeClass="active"
            >
                {navName}
            </Link>
        </li>
    );
}
