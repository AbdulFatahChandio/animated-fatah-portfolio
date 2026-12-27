import { useEffect, useState } from 'react';

const sectionLinks = [
  ['#home', 'Home'],
  ['#about', 'About'],
  ['#services', 'Services'],
  ['#experience', 'Experience'],
  ['#skills', 'Skills'],
  ['#projects', 'Projects'],
  ['#contact', 'Contact'],
];

/** Top-of-page nav — scrolls away with the page (not fixed/sticky). */
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px)');
    const closeOnWide = () => {
      if (media.matches) setMenuOpen(false);
    };
    media.addEventListener('change', closeOnWide);
    return () => media.removeEventListener('change', closeOnWide);
  }, []);

  return (
    <header className="relative z-50 w-full border-b border-white/10 bg-[#0b1f39]">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 py-4 md:py-5 flex items-center justify-between">
        <a
          href="#home"
          aria-label="Abdul Fatah home"
          className="text-lg md:text-xl font-black text-red-600 tracking-tighter flex items-center gap-2 drop-shadow-[0_2px_15px_rgba(245,158,11,0.35)]"
        >
          <img src="/Fatah.webp" alt="" className="size-8 rounded-full object-cover" />
          <span>ABDUL FATAH</span>
        </a>

        <nav className="hidden md:flex items-center gap-2 lg:gap-5 text-[10px] lg:text-xs font-mono uppercase tracking-wider text-white/80">
          {sectionLinks.map(([href, label]) => (
            <a key={href} href={href} className="hover:text-red-500 transition-colors">
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="md:hidden min-h-11 min-w-11 px-3 rounded border border-white/20 text-[11px] font-mono uppercase tracking-widest text-white"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close sections' : 'Open sections'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? 'Close' : 'Sections'}
          </button>
          <a
            href="https://www.linkedin.com/in/abdul-fatah-chandio/"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-11 inline-flex items-center px-5 rounded bg-amber-700 hover:bg-amber-800 text-white font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-[0_0_20px_rgba(245,158,11,0.35)] hover:scale-105 active:scale-95"
          >
            Hire Me
          </a>
        </div>
      </div>

      {menuOpen && (
        <nav className="md:hidden absolute top-full left-6 right-6 mt-2 flex flex-col rounded-xl border border-white/15 bg-[#102643]/95 backdrop-blur-md p-2 shadow-2xl z-50">
          {sectionLinks.map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="min-h-11 flex items-center px-4 text-xs font-mono uppercase tracking-widest text-white/80 hover:text-red-500"
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Navbar;
