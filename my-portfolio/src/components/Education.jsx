export default function Education() {
  return (
    <section id="education" className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-200">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-purple-400 mb-12 text-center">🎓 Education</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="neo-card p-6">
            <h3 className="text-xl font-semibold text-purple-300">
              Bachelor of Engineering – Information Science & Engineering
            </h3>
            <p className="text-gray-400 mt-2">
              Mangalore Institute of Technology & Engineering, Moodabidre
            </p>
            <p className="mt-1">2022 – Present</p>
            <p className="mt-1 font-medium text-gray-300">CGPA: 8.45</p>
          </div>

          <div className="neo-card p-6">
            <h3 className="text-xl font-semibold text-purple-300">Senior Secondary (12th)</h3>
            <p className="text-gray-400 mt-2">Alvas PU College, Moodabidri</p>
            <p className="mt-1">2020 – 2022</p>
            <p className="mt-1 font-medium text-gray-300">Percentage: 91.66%</p>
          </div>

          <div className="neo-card p-6">
            <h3 className="text-xl font-semibold text-purple-300">Secondary School (SSLC)</h3>
            <p className="text-gray-400 mt-2">Rotary English Medium School, Kinnigoli</p>
            <p className="mt-1">2019 – 2020</p>
            <p className="mt-1 font-medium text-gray-300">Percentage: 90.72%</p>
          </div>
        </div>
      </div>
    </section>
  );
}
