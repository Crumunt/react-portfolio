import { Component } from 'react';
import BrandLogo from './BrandLogo';
import NavLink from './partials/NavLink';

class Header extends Component {
  constructor(props) {
    super(props);
    this.state = {
      activeSection: 'home',
    };
    this.handleScroll = this.handleScroll.bind(this);
  }

  componentDidMount() {
    this.sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', this.handleScroll);
  }

  componentWillUnmount() {
    window.removeEventListener('scroll', this.handleScroll);
  }

  handleScroll() {
    const scrollY = window.pageYOffset;

    this.sections.forEach((section) => {
      const sectionTop = section.offsetTop - 80;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        if (this.state.activeSection !== sectionId) {
          this.setState({ activeSection: sectionId });
        }
      }
    });
  }

  render() {
    const { activeSection } = this.state;

    return (
      <nav className="fixed w-full z-20 top-0 start-0 backdrop-blur-md bg-white/20 border-b border-white/20 dark:border-gray-600">
        <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
          <BrandLogo />
          <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
            <button
              data-collapse-toggle="navbar-sticky"
              type="button"
              className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
              aria-controls="navbar-sticky"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className="w-5 h-5"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 17 14"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M1 1h15M1 7h15M1 13h15"
                />
              </svg>
            </button>
          </div>
          <div
            className="items-center justify-between hidden w-full md:flex md:w-auto md:order-1"
            id="navbar-sticky"
          >
            <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium border border-gray-100 rounded-lg md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0">
              <NavLink navTarget="home" navName="Home" isActive={activeSection === 'home'} />
              <NavLink navTarget="about-me" navName="About" isActive={activeSection === 'about-me'} />
              <NavLink navTarget="projects" navName="Projects" isActive={activeSection === 'projects'} />
              <NavLink navTarget="contact-me" navName="Contact" isActive={activeSection === 'contact-me'} />
            </ul>
          </div>
        </div>
      </nav>
    );
  }
}

export default Header;
