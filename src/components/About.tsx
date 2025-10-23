import { User, Briefcase, GraduationCap } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center py-20 px-4">
      <div className="max-w-6xl w-full">
        <h2 className="text-5xl font-bold text-white mb-12 text-center">
          Über mich
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-gradient-to-br from-cyan-500/10 to-blue-600/10 p-8 rounded-2xl backdrop-blur-sm border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300">
            <div className="bg-cyan-500/20 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <User className="text-cyan-400" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Profil</h3>
            <p className="text-gray-300">
              Leidenschaftlicher Entwickler mit Fokus auf clean code und benutzerfreundliche Lösungen.
            </p>
          </div>

          <div className="bg-gradient-to-br from-cyan-500/10 to-blue-600/10 p-8 rounded-2xl backdrop-blur-sm border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300">
            <div className="bg-cyan-500/20 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <Briefcase className="text-cyan-400" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Erfahrung</h3>
            <p className="text-gray-300">
              Expertise in Full-Stack Development mit modernen Frameworks und Best Practices.
            </p>
          </div>

          <div className="bg-gradient-to-br from-cyan-500/10 to-blue-600/10 p-8 rounded-2xl backdrop-blur-sm border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300">
            <div className="bg-cyan-500/20 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <GraduationCap className="text-cyan-400" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Ausbildung</h3>
            <p className="text-gray-300">
              Fachinformatiker für Anwendungsentwicklung mit fundiertem technischem Know-how.
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-cyan-500/5 to-blue-600/5 p-10 rounded-2xl backdrop-blur-sm border border-cyan-500/20">
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Als Fachinformatiker für Anwendungsentwicklung entwickle ich innovative Softwarelösungen
            mit Schwerpunkt auf Webtechnologien. Meine Arbeit zeichnet sich durch sauberen,
            wartbaren Code und intuitive Benutzeroberflächen aus.
          </p>
          <p className="text-gray-300 text-lg leading-relaxed">
            Ich lege großen Wert auf kontinuierliches Lernen und halte mich stets über die
            neuesten Entwicklungen in der Softwareentwicklung auf dem Laufenden. Mein Ziel ist es,
            Lösungen zu schaffen, die nicht nur funktional, sondern auch elegant und zukunftssicher sind.
          </p>
        </div>
      </div>
    </section>
  );
}
