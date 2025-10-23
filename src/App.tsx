import Background3D from './components/Background3D';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      <Background3D />
      <Navigation />
      <div id="hero">
        <Hero />
      </div>
      <About />
      <Skills />
      <Contact />
      <footer className="text-center py-8 text-gray-400 border-t border-cyan-500/20">
        <p>&copy; 2025 Cornelius. Alle Rechte vorbehalten.</p>
      </footer>
    </div>
  );
}

export default App;
