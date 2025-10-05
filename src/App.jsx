import './App.css';
import Header from './components/Header';
import Hero from './components/hero/Hero';
import About from './components/about/About';
import Footer from './components/Footer';
import Projects from './components/projects/Projects';
import Contact from './components/contact/Contact';

function App() {

  return (
    <div className="scroll-smooth">
      <Header />
      <Hero />
      <About />
      <Projects />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
