export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      
      {/* Hero Section */}
      <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
        Hi, I'm <span className="text-pink-500">Faran</span>
      </h1>

      <p className="mt-6 max-w-2xl text-gray-400 text-lg">
        BS Computer Games Development student.
        I build modern game UIs, interactive experiences,
        and responsive web applications using Next.js and Tailwind.
      </p>

      {/* Buttons */}
      <div className="mt-8 flex gap-4">
        <a
          href="#projects"
          className="px-6 py-3 bg-pink-500 hover:bg-pink-600 rounded-xl transition"
        >
          View Work
        </a>

        <a
          href="#contact"
          className="px-6 py-3 border border-gray-700 hover:border-pink-500 rounded-xl transition"
        >
          Contact Me
        </a>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-6 text-gray-500 text-sm">
        © {new Date().getFullYear()} Faran Rehmat. All rights reserved.
      </footer>

    </main>
  );
}