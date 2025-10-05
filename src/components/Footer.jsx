import BrandLogo from "./BrandLogo";

const currentDate = new Date();
const currentYear = currentDate.getFullYear();

export default function Footer() {
    return (
        <footer className="bg-white shadow-sm">
            <div className="w-full p-4 md:py-8">
                <div className="sm:flex sm:items-center sm:justify-between">
                    <BrandLogo />
                    <ul className="flex flex-wrap items-center mb-6 text-sm font-medium text-gray-500 sm:mb-0 text-gray-200">
                        <li>
                            <a href="#" className="hover:underline me-4 md:me-6">About</a>
                        </li>
                        <li>
                            <a href="#" className="hover:underline me-4 md:me-6">Privacy Policy</a>
                        </li>
                        <li>
                            <a href="#" className="hover:underline me-4 md:me-6">Licensing</a>
                        </li>
                        <li>
                            <a href="#" className="hover:underline">Contact</a>
                        </li>
                    </ul>
                </div>
                <hr className="my-6 border-gray-200 sm:mx-auto lg:my-8" />
                <span className="block text-sm text-gray-500 sm:text-center text-gray-400">&copy; {currentYear} All Rights Reserved.</span>
            </div>
        </footer>
    )
}