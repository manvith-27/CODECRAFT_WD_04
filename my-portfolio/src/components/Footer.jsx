export default function Footer() {
  return (
    <footer className="bg-purple-600 text-white py-6 mt-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center px-4">
        <p className="text-sm">
          © {new Date().getFullYear()} Manvith Suvarna. All Rights Reserved.
        </p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a
            href="https://www.linkedin.com/in/manvith-suvarna-378166285"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/manvith-27"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300"
          >
            GitHub
          </a>
          <a
            href="mailto:suvarnamanvith20@gmail.com"
            className="hover:text-gray-300"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
