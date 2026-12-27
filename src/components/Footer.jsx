import FooterSocialIcons from './FooterSocialIcons';

const Footer = () => {
  return (
    <footer className="bg-[#081b33] text-white py-16 px-6 md:px-12 border-t border-white/10 select-none relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col space-y-12">
        
        {/* Top Section: Brand & Quick Links */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pb-12 border-b border-white/10">
          <div className="flex items-center gap-3 text-xl font-black text-red-600 tracking-tighter drop-shadow-[0_2px_15px_rgba(245,158,11,0.35)]">
            <img src="/Fatah.webp" alt="" className="size-10 rounded-full object-cover" />
            <span>ABDUL FATAH</span>
          </div>

          {/* Quick Navigation Links */}
          <nav className="flex flex-wrap gap-x-4 gap-y-1 md:gap-8 text-xs font-mono uppercase tracking-widest text-white/70">
            <a href="#home" className="min-h-11 inline-flex items-center hover:text-red-500 transition-colors">Home</a>
            <a href="#about" className="min-h-11 inline-flex items-center hover:text-red-500 transition-colors">About</a>
            <a href="#services" className="min-h-11 inline-flex items-center hover:text-red-500 transition-colors">Services</a>
            <a href="#experience" className="min-h-11 inline-flex items-center hover:text-red-500 transition-colors">Experience</a>
            <a href="#skills" className="min-h-11 inline-flex items-center hover:text-red-500 transition-colors">Skills</a>
            <a href="#projects" className="min-h-11 inline-flex items-center hover:text-red-500 transition-colors">Projects</a>
            <a href="#contact" className="min-h-11 inline-flex items-center hover:text-red-500 transition-colors">Contact</a>
          </nav>
        </div>

        {/* Middle Section: premium animated social dock (21st Social Icons, Netflix-themed) */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-xs font-mono text-white/60">
          <FooterSocialIcons />
        </div>

        <div className="pt-6 border-t border-white/5 text-xs font-mono text-white/50 tracking-wide break-words">
          <p>Abdul Fatah Chandio — Fullstack Developer, Karachi, Pakistan. Websites. Apps. ERP Systems.</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
