import { TypeAnimation } from "react-type-animation";
import Section from '../Section';
import { Link } from "react-scroll";

export default function Hero() {


    return (
        <Section sectionID={'home'}>
            <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 mx-auto max-w-screen-xl text-center gap-16 py-8">
                <div className="group-top">
                    <h1 className="mb-4 text-4xl font-extrabold tracking-tight leading-none text-gray-900 md:text-5xl lg:text-6xl">
                        Hi, I&apos;m Lorenz Bocatot
                    </h1>
                    <span className="mb-4 text-lg font-extrabold tracking-tight leading-none text-gray-900 md:text-xl lg:text-2xl">
                        <TypeAnimation
                            sequence={[
                                'Always Learning',
                                3000,
                                'Backend-Curious',
                                4500,
                                'Laravel-Driven Development',
                                5000,
                            ]}
                            speed={50}
                            style={{ display: 'inline-block' }}
                            repeat={Infinity}
                        />
                    </span>
                </div>
                <div className="group-bottom">
                    <p className="mb-8 text-lg font-normal text-gray-700 lg:text-xl sm:px-16 lg:px-48">
                        I develop scalable, user-friendly web solutions — from front-end interfaces to backend logic.
                        Clean code, performance, and real-world impact drive everything I build. Let&apos;s create something great.
                    </p>
                    <div className="flex flex-col space-y-4 sm:flex-row sm:justify-center sm:space-y-0">
                        <Link to="contact-me" smooth={true}
                            duration={500} className="inline-flex justify-between items-center py-3 px-5 text-base font-medium text-white rounded-lg backdrop-blur-md bg-gray-900/80 border border-white/30 shadow-md hover:bg-gray-900/30 transition-all w-100 cursor-pointer">
                            Contact Me
                            <svg
                                className="w-3.5 h-3.5 ms-2 rtl:rotate-180"
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 14 10"
                            >
                                <path
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M1 5h12m0 0L9 1m4 4L9 9"
                                />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
        </Section>
    )
}