const projects = [
  {
    title: "Voice Driven Interview Simulator and Analyser",
    date: "April 2025",
    description:
      "Developed an intelligent interview simulator that mimics realistic interview scenarios using conversational voice interaction. Integrated AI-driven question generation based on the user's resume and selected job role for enhanced personalization.",
    tech: "React.js, Node.js, MongoDB, Python, Google Speech-to-Text, Whisper, Amazon Polly, AWS",
    link: "#",
  },
  {
    title: "Tic Tac Toe Game",
    date: "July 2025",
    description:
      "Developed an interactive web-based Tic Tac Toe game to enhance frontend and logical thinking skills.",
    tech: "HTML, CSS, JavaScript",
    link: "https://github.com/manvith-27/tic-tac-toe",
  },
  {
    title: "Personal Portfolio Website",
    date: "August 2025",
    description:
      "Built a responsive personal portfolio website to showcase my education, skills, projects, and achievements. Developed using React, Vite, and Tailwind CSS with smooth scrolling navigation and deployment on Netlify.",
    tech: "React.js, Vite, Tailwind CSS, Netlify",
    link: "https://your-portfolio-link.com", // replace with live link once deployed
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-200">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-purple-400 mb-12 text-center">
          🚀 Projects
        </h2>
        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              className="neo-card p-6"
            >
              <h3 className="text-2xl font-semibold text-purple-300">
                {project.title}
              </h3>
              <p className="text-sm text-gray-400">{project.date}</p>
              <p className="mt-4 text-gray-300 leading-relaxed">
                {project.description}
              </p>
              <p className="mt-3 text-sm text-gray-400">
                <strong>Tech Stack:</strong> {project.tech}
              </p>
              {project.link && project.link !== "#" && (
                <a
                  href={project.link}
                  className="inline-block mt-6 px-5 py-2 rounded-lg text-purple-300 font-medium
                             shadow-[4px_4px_8px_#141414,-4px_-4px_8px_#2a2a2a]
                             hover:shadow-[6px_6px_12px_#141414,-6px_-6px_12px_#2a2a2a]
                             transition"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  🔗 View Project
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
