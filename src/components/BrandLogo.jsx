import Logo from '../assets/logo.png';
import { Link } from 'react-scroll';
export default function BrandLogo() {
    return (
        <Link to="home" smooth={true}
            duration={500}
            spy={true} className="flex items-center space-x-3 rtl:space-x-reverse cursor-pointer">
            <img src={Logo} className="h-10" alt="Logo" />
            <span className="self-center text-xl font-semibold whitespace-nowrap dark:text-dark">Bits & Bugs</span>
        </Link>
    );
}
