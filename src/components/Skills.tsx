import { Code, Database, Globe, Laptop, Server, Terminal } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      icon: <Globe size={32} />,
      title: 'Frontend',
      skills: ['React', 'TypeScript', 'Tailwind CSS', 'Three.js', 'HTML5/CSS3']
    },
    {
      icon: <Server size={32} />,
      title: 'Backend',
      skills: ['Node.js', 'Python', 'Java', 'REST APIs', 'GraphQL']
    },
    {
      icon: <Database size={32} />,
      title: 'Datenbanken',
      skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Supabase', 'Redis']
    },
    {
      icon: <Terminal size={32} />,
      title: 'DevOps',
      skills: ['Git', 'Docker', 'CI/CD', 'Linux', 'AWS']
    },
    {
      icon: <Code size={32} />,
      title: 'Programmiersprachen',
      skills: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C#']
    },
    {
      icon: <Laptop size={32} />,
      title: 'Tools',
      skills: ['VS Code', 'Vite', 'Webpack', 'npm/yarn', 'Postman']
    }
  ];

  return (
    <section id="skills" className="min-h-screen flex items-center justify-center py-20 px-4">
      <div className="max-w-7xl w-full">
        <h2 className="text-5xl font-bold text-white mb-12 text-center">
          Technologien & Skills
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-cyan-500/10 to-blue-600/10 p-8 rounded-2xl backdrop-blur-sm border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300 hover:scale-105"
            >
              <div className="bg-cyan-500/20 w-16 h-16 rounded-full flex items-center justify-center mb-6 text-cyan-400">
                {category.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{category.title}</h3>
              <ul className="space-y-2">
                {category.skills.map((skill, skillIndex) => (
                  <li key={skillIndex} className="text-gray-300 flex items-center gap-2">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
