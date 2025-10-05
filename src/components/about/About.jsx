import Section from '../Section';
import Icon from '../about/Icon';
import ReactLogo from '../../assets/About/react.svg';
import JqueryLogo from '../../assets/About/jquery.svg';
import PythonLogo from '../../assets/About/python.svg';
import LaravelLogo from '../../assets/About/laravel.svg';
import FlutterLogo from '../../assets/About/flutter.svg';
import BootstrapLogo from '../../assets/About/bootstrap.svg';
import PhpLogo from '../../assets/About/php.svg';
import JsLogo from '../../assets/About/js.svg';
import CssLogo from '../../assets/About/css.svg';
import HtmlLogo from '../../assets/About/html.svg';
import JavaLogo from '../../assets/About/java.svg';
import CLogo from '../../assets/About/C.svg';
export default function About() {
    return (
        <Section isAlter={true} sectionID={'about-me'}>
            <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 mx-auto max-w-screen-xl text-center gap-16 py-8 lg:grid lg:grid-cols-2 lg:py-16 lg:px-6">
                <div className="font-light text-gray-500 sm:text-lg dark:text-gray-400">
                    <h2 className="mb-4 text-4xl tracking-tight font-extrabold text-gray-900 dark:text-white">About Me</h2>
                    <p className="mb-4 font-normal text-gray-300 text-md">
                        I'm a 4th-year Bachelor of Science in Information Technology student at Central Luzon State University, majoring in Systems Development. I&apos;m passionate about building efficient, scalable, and user-centered web applications — with a strong interest in backend development and clean system architecture.
                        <span><br /><br /></span>
                        Throughout my academic journey, I've developed a solid foundation in software engineering principles, database management, and full-stack web development. I'm especially drawn to technologies that streamline development workflows and improve user experience.
                    </p>
                </div>
                <div className="grid grid-cols-4 md:grid-cols-5 gap-4 mt-8">
                    <Icon src={ReactLogo} alt="React Logo" />
                    <Icon src={JqueryLogo} alt="Jquery Logo" />
                    <Icon src={PythonLogo} alt="Pyhton Logo" />
                    <Icon src={LaravelLogo} alt="Laravel Logo" />
                    <Icon src={FlutterLogo} alt="Flutter Logo" />
                    <Icon src={BootstrapLogo} alt="Bootstrap Logo" />
                    <Icon src={PhpLogo} alt="Php Logo" />
                    <Icon src={JsLogo} alt="Javascript Logo" />
                    <Icon src={CssLogo} alt="CSS Logo" />
                    <Icon src={HtmlLogo} alt="HTML Logo" />
                    <Icon src={JavaLogo} alt="Java Logo" />
                    <Icon src={CLogo} alt="C Logo" />
                </div>
            </div>

        </Section>

    )
}