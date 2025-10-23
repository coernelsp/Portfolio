import { Mail, Github, Linkedin, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="min-h-screen flex items-center justify-center py-20 px-4">
      <div className="max-w-4xl w-full">
        <h2 className="text-5xl font-bold text-white mb-12 text-center">
          Kontakt
        </h2>

        <div className="bg-gradient-to-br from-cyan-500/10 to-blue-600/10 p-10 rounded-2xl backdrop-blur-sm border border-cyan-500/20">
          <p className="text-gray-300 text-lg text-center mb-12">
            Interessiert an einer Zusammenarbeit? Kontaktieren Sie mich gerne!
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <a
              href="mailto:cornelius@example.com"
              className="flex items-center gap-4 bg-cyan-500/20 hover:bg-cyan-500/30 p-6 rounded-xl backdrop-blur-sm border border-cyan-500/30 transition-all duration-300 hover:scale-105"
            >
              <div className="bg-cyan-500/30 w-14 h-14 rounded-full flex items-center justify-center">
                <Mail className="text-cyan-400" size={24} />
              </div>
              <div>
                <p className="text-white font-semibold mb-1">E-Mail</p>
                <p className="text-gray-400 text-sm">cornelius@example.com</p>
              </div>
            </a>

            <a
              href="https://github.com/cornelius"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-cyan-500/20 hover:bg-cyan-500/30 p-6 rounded-xl backdrop-blur-sm border border-cyan-500/30 transition-all duration-300 hover:scale-105"
            >
              <div className="bg-cyan-500/30 w-14 h-14 rounded-full flex items-center justify-center">
                <Github className="text-cyan-400" size={24} />
              </div>
              <div>
                <p className="text-white font-semibold mb-1">GitHub</p>
                <p className="text-gray-400 text-sm">github.com/cornelius</p>
              </div>
            </a>

            <a
              href="https://linkedin.com/in/cornelius"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-cyan-500/20 hover:bg-cyan-500/30 p-6 rounded-xl backdrop-blur-sm border border-cyan-500/30 transition-all duration-300 hover:scale-105"
            >
              <div className="bg-cyan-500/30 w-14 h-14 rounded-full flex items-center justify-center">
                <Linkedin className="text-cyan-400" size={24} />
              </div>
              <div>
                <p className="text-white font-semibold mb-1">LinkedIn</p>
                <p className="text-gray-400 text-sm">linkedin.com/in/cornelius</p>
              </div>
            </a>

            <div className="flex items-center gap-4 bg-cyan-500/20 p-6 rounded-xl backdrop-blur-sm border border-cyan-500/30">
              <div className="bg-cyan-500/30 w-14 h-14 rounded-full flex items-center justify-center">
                <MapPin className="text-cyan-400" size={24} />
              </div>
              <div>
                <p className="text-white font-semibold mb-1">Standort</p>
                <p className="text-gray-400 text-sm">Deutschland</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
