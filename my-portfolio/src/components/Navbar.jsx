import { useState, useEffect } from "react";

export default function Navbar() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  return (
    <nav className="flex justify-between items-center p-6 bg-white dark:bg-gray-900 fixed w-full z-10 shadow-md">
      <h1 className="text-2xl font-bold text-purple-600 dark:text-purple-400">Portfolio</h1>
      <div className="flex items-center space-x-6">
        <ul className="flex space-x-6 text-gray-700 dark:text-gray-200">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <button
          onClick={() => setDark(!dark)}
          className="px-3 py-1 border rounded-md text-sm"
        >
          {dark ? "☀️" : "🌙"}
        </button>
      </div>
    </nav>
  );
}
