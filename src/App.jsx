import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Projects from './components/Projects.jsx';
import Capabilities from './components/Capabilities.jsx';
import Services from './components/Services.jsx';
import Process from './components/Process.jsx';
import Pipeline from './components/Pipeline.jsx';
import Skills from './components/Skills.jsx';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import NotFound from './components/NotFound.jsx';
import { useScrollReveal } from './hooks.js';
import AskBhavya from './components/AskBhavya.jsx';

// On Vercel, unknown URLs are served public/404.html. This check covers
// local dev and any host that falls back to index.html for every path.
const path = window.location.pathname.replace(/\/+$/, '');
const isHome = path === '' || path === '/index.html';

export default function App() {
  useScrollReveal();
  if (!isHome) return <NotFound />;

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Projects />
        <Capabilities />
        <Services />
        <Process />
        <Pipeline />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
      <AskBhavya />
    </>
  );
}
