export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#060409]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <img
            src="/assets/aistudio/WhatsApp_Image_2026-12-25_at_1.41.31_PM_1475d14d.jpeg"
            alt="Harshit Editer Logo"
            referrerPolicy="no-referrer"
            className="h-7 w-7 rounded-full object-cover ring-1 ring-fuchsia-400/55 shrink-0"
          />
          <p className="text-xs text-zinc-400">
            &copy; 2026 Harshit Editer. All Rights Reserved.
          </p>
        </div>

        <div className="flex items-center gap-6 text-xs text-zinc-500">
          <a href="#about" className="hover:text-fuchsia-300 transition-colors">
            About
          </a>
          <a href="#services" className="hover:text-fuchsia-300 transition-colors">
            Services
          </a>
          <a href="#work" className="hover:text-fuchsia-300 transition-colors">
            Work
          </a>
          <a href="#top" className="hover:text-orange-300 transition-colors">
            Back to Top
          </a>
        </div>
      </div>
    </footer>
  );
}
