import { motion } from "framer-motion";

const skills = [
  // Programming
  { name: "C", level: "85%" },
  { name: "Java", level: "80%" },
  { name: "C++", level: "75%" },
  { name: "Python", level: "85%" },

  // Frontend
  { name: "HTML", level: "90%" },
  { name: "CSS", level: "85%" },
  { name: "React", level: "80%" },

  // Backend
  { name: "Node.js", level: "75%" },
  { name: "Express.js", level: "70%" },

  // Database
  { name: "MySQL", level: "75%" },
  { name: "MongoDB", level: "70%" },

  // Tools
  { name: "VS Code", level: "90%" },
  { name: "GitHub", level: "85%" },
  { name: "Postman", level: "80%" },
  { name: "Figma", level: "75%" },
  { name: "Jupyter Notebook", level: "70%" },
  { name: "Excel", level: "80%" },
  { name: "MS Office", level: "85%" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-200">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-purple-400 mb-12 text-center">⚡ Skills</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <div key={index} className="neo-card p-6">
              <h3 className="font-semibold text-purple-300">{skill.name}</h3>
              <div className="w-full bg-gray-700 rounded-full h-3 mt-3 shadow-inner">
                <motion.div
                  className="bg-purple-500 h-3 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.8)]"
                  initial={{ width: 0 }}
                  animate={{ width: skill.level }}
                  transition={{ duration: 1.2, delay: index * 0.15 }}
                />
              </div>
              <p className="mt-2 text-sm text-gray-400">{skill.level}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
