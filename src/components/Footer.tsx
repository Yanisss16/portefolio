import GithubIcon from "./GithubIcon";

export default function Footer() {
  return (
    <footer className="bg-ink text-slate-300">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-semibold text-white">Yanis Rkhaili</p>
          <p className="mt-1 text-slate-400">
            Développeur Web &amp; Solutions d&apos;Automatisation / Optimisation
          </p>
        </div>
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/Yanisss16"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-white"
          >
            <GithubIcon size={16} />
            GitHub
          </a>
          <span className="text-slate-500">© 2026</span>
        </div>
      </div>
    </footer>
  );
}
