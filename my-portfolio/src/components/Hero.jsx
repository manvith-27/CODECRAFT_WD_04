import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="h-screen flex flex-col justify-center items-center text-center 
                 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-200"
    >
      {/* Profile Picture inside Neo Card */}
      <motion.div
        className="neo-card p-3 rounded-full mb-6"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1 }}
      >
        <img
          src="/profile.jpg" // 👈 ensure this is in public/
          alt="Profile"
          className="w-48 h-48 object-cover border-4 border-gray-700 rounded-full"
        />
      </motion.div>

      {/* Name & Title */}
      <motion.h1
        className="text-4xl md:text-5xl font-extrabold text-purple-400"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Hi, I'm <span className="text-purple-300">Manvith Suvarna</span>
      </motion.h1>

      <motion.h2
        className="text-lg md:text-xl mt-3 text-gray-400"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        Information Science & Engineering Student
      </motion.h2>

      {/* Short Intro */}
      <motion.p
        className="mt-4 max-w-xl text-gray-400 text-sm md:text-base leading-relaxed"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        Passionate about software development, web technologies, and building innovative 
        projects with modern tools. I enjoy solving problems and continuously learning.
      </motion.p>

      {/* Buttons */}
      <motion.div
        className="mt-6 flex space-x-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <a
          href="#projects"
          className="neo-card px-6 py-2 text-purple-300 font-medium hover:text-purple-200"
        >
          🚀 View My Work
        </a>
        <a
          href="#contact"
          className="neo-card px-6 py-2 text-purple-300 font-medium hover:text-purple-200"
        >
          📩 Get In Touch
        </a>
      </motion.div>
    </section>
  );
}
