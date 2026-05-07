import Link from "next/link";

export default function Home() {
  return (
    <main className="flex-1 flex items-center justify-center px-6 py-24">
      <div className="max-w-2xl w-full">
        <p className="text-sm uppercase tracking-[0.2em] text-neutral-500 mb-6">
          aaronvillegas.com
        </p>
        <h1 className="text-5xl sm:text-6xl font-semibold tracking-tight mb-6">
          Aaron Villegas
        </h1>
        <p className="text-lg text-neutral-300 leading-relaxed mb-10">
          Builder. Trader. Researcher. This is my corner of the internet —
          projects, writing, and whatever else I&apos;m working on.
        </p>

        <nav className="flex flex-wrap gap-x-6 gap-y-3 text-neutral-400">
          <Link
            href="/about"
            className="hover:text-white transition-colors underline-offset-4 hover:underline"
          >
            About
          </Link>
          <Link
            href="/projects"
            className="hover:text-white transition-colors underline-offset-4 hover:underline"
          >
            Projects
          </Link>
          <Link
            href="/writing"
            className="hover:text-white transition-colors underline-offset-4 hover:underline"
          >
            Writing
          </Link>
          <a
            href="https://github.com/advillegas"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors underline-offset-4 hover:underline"
          >
            GitHub
          </a>
        </nav>

        <footer className="mt-24 text-sm text-neutral-600">
          © {new Date().getFullYear()} Aaron Villegas
        </footer>
      </div>
    </main>
  );
}
