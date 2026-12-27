import { useState } from 'react';

/**
 * Premium animated social dock — adapted from 21st.dev Social Icons
 * (jatin-yadav05) and restyled for Netflix-dark portfolio (red accents, mono).
 */
const socials = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/abdul-fatah-chandio/',
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-[18px]">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M8 11v6M8 8v.01M12 17v-3.5a2.5 2.5 0 015 0V17" />
      </svg>
    ),
  },
  {
    name: 'Fiverr',
    href: 'https://www.fiverr.com/s/d0Nakaa',
    external: true,
    icon: <span className="font-black tracking-tight text-sm">fi</span>,
  },
];

const FooterSocialIcons = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <div className="relative flex items-center gap-0.5 px-1.5 py-1.5 rounded-2xl bg-[#0b1f39] border border-white/10 shadow-[0_0_30px_rgba(245,158,11,0.08)]">
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-red-600/[0.06] to-transparent pointer-events-none" />

      {socials.map((social, index) => (
        <a
          key={social.name}
          href={social.href}
          {...(social.external
            ? { target: '_blank', rel: 'noopener noreferrer' }
            : {})}
          className="group relative flex items-center justify-center size-10 rounded-xl transition-colors duration-200"
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
          aria-label={social.name}
        >
          <span
            className={`absolute inset-1 rounded-lg bg-red-600/20 transition-all duration-300 ease-out ${
              hoveredIndex === index ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
            }`}
          />

          <span
            className={`relative z-10 transition-all duration-300 ease-out ${
              hoveredIndex === index ? 'text-red-500 scale-110' : 'text-white/55'
            }`}
          >
            {social.icon}
          </span>

          <span
            className={`absolute bottom-1.5 left-1/2 -translate-x-1/2 h-[2px] rounded-full bg-red-600 transition-all duration-300 ease-out ${
              hoveredIndex === index ? 'w-3 opacity-100' : 'w-0 opacity-0'
            }`}
          />

          <span
            className={`absolute -top-10 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md bg-[#102643] border border-red-600/40 text-white text-[10px] font-mono uppercase tracking-widest whitespace-nowrap shadow-[0_8px_24px_rgba(0,0,0,0.8)] transition-all duration-300 ease-out ${
              hoveredIndex === index
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-1 pointer-events-none'
            }`}
          >
            {social.name} //
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 size-2 rotate-45 bg-[#102643] border-r border-b border-red-600/40" />
          </span>
        </a>
      ))}
    </div>
  );
};

export default FooterSocialIcons;
