import { Code2, ChevronDown } from 'lucide-react';

export default function Hero() {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative">
      <div className="text-center z-10 px-4">
        <div className="flex justify-center mb-6">
          <div className="bg-cyan-500/10 p-4 rounded-full backdrop-blur-sm border border-cyan-500/20">
            <Code2 size={48} className="text-cyan-400" />
          </div>
        </div>
        <h1 className="text-6xl md:text-8xl font-bold mb-4 text-white">
          Cornelius
        </h1>
        <div className="h-1 w-32 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto mb-6"></div>
        <p className="text-2xl md:text-3xl text-cyan-300 mb-8">
          Fachinformatiker für Anwendungsentwicklung
        </p>
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-12">
          Spezialisiert auf moderne Webtechnologien und innovative Softwarelösungen
        </p>
        <button
          onClick={scrollToAbout}
          className="animate-bounce bg-cyan-500/20 hover:bg-cyan-500/30 text-white px-8 py-3 rounded-full backdrop-blur-sm border border-cyan-500/30 transition-all duration-300 flex items-center gap-2 mx-auto"
        >
          <span>Mehr erfahren</span>
          <ChevronDown size={20} />
        </button>
      </div>
    </section>
  );
}
