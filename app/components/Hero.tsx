export default function Hero() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="mb-4 text-sm font-medium tracking-wide text-gray-500 uppercase">
        Business Graduate • Computer Science Student
      </p>

      <h1 className="max-w-4xl text-5xl font-bold tracking-tight sm:text-6xl">
        Building AI, automation, and modern web applications.
      </h1>

      <p className="mt-6 max-w-2xl text-lg text-gray-600">
        I'm Derek Lin, a business graduate pursuing computer science
        with interests in artificial intelligence, full-stack development,
        and machine learning.
      </p>

      <div className="mt-10 flex gap-4">
        <a
          href="#projects"
          className="rounded-xl bg-black px-6 py-3 text-sm font-medium text-white transition hover:opacity-80"
        >
          View Projects
        </a>

        <a
          href="/resume.pdf"
          target="_blank"
          className="rounded-xl border border-gray-300 px-6 py-3 text-sm font-medium transition hover:bg-gray-100"
        >
          Resume
        </a>
      </div>
    </section>
  );
}