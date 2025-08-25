export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-200"
    >
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-purple-400 mb-10">📩 Contact Me</h2>

        <div className="neo-card p-8 space-y-6">
          <p className="text-lg text-gray-300">
            I'd love to connect with you! Feel free to reach out for collaborations,
            opportunities, or just to say hi.
          </p>

          <div className="space-y-4 text-gray-300">
            <p>
              📧{" "}
              <a
                href="mailto:suvarnamanvith20@gmail.com"
                className="text-purple-300 hover:underline"
              >
                suvarnamanvith20@gmail.com
              </a>
            </p>
            <p>📞 +91 8660688816</p>
            <p>
              🔗{" "}
              <a
                href="https://www.linkedin.com/in/manvith-suvarna-378166285"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-300 hover:underline"
              >
                LinkedIn
              </a>
            </p>
            <p>
              💻{" "}
              <a
                href="https://github.com/manvith-27"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-300 hover:underline"
              >
                GitHub
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
