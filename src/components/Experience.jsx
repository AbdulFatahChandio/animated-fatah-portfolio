import NetflixGlowCard from './NetflixGlowCard';

const experiences = [
  {
    company: 'TeamX Pakistan',
    role: 'Backend Developer and Fullstack Developer',
    description:
      'At TeamX Pakistan I work as a Backend Developer and also build fullstack features end to end. I have independently built backend systems, databases and APIs for e-commerce stores, and contributed to other store and coffee brand projects, the company website redesign and chatbot work with the team.',
    bullets: [
      'Built e-commerce backend APIs and database design for online stores, including a UAE skincare, beauty, wellness and lenses store built with Next.js.',
      'Integrated payment gateways including Stripe and Paymennt.',
      'Worked with AWS for deployment and backend services.',
      'Built frontend screens in React and Next.js and connected them to my own APIs.',
      'Contributed backend work to the TeamX website redesign.',
      'Contributed to chatbot features with the team.',
      'Worked on ERP-style dashboards and business record systems.',
    ],
  },
  {
    company: 'Freelance — LRC Library Management System',
    role: 'AKQS LRC Library System',
    description:
      'Freelance frontend work on the AKQS LRC library system, aligning the React frontend with the backend features agreed with the client.',
    bullets: [
      'Borrower records with academy staff reference and borrowing history.',
      'Staff PDF reports and monthly statistics.',
      'Reader purpose tracking.',
      'Excel import and export.',
      'Bilingual search and interface in English and Urdu.',
      'Public book availability page so readers can check a book before visiting.',
    ],
  },
  {
    company: 'Fiverr',
    role: 'Fullstack Developer',
    period: 'Since 2026',
    description:
      'I am actively working on Fiverr since 2026, offering website, web app and bug-fix work for international clients.',
    gigUrl: 'https://www.fiverr.com/s/d0Nakaa',
  },
];

const Experience = () => (
  <section
    id="experience"
    className="relative w-full bg-[#081b33] text-white py-28 md:py-36 px-5 md:px-14 overflow-hidden"
  >
    <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-red-900/10 rounded-full blur-[160px] pointer-events-none" />
    <div className="relative z-10 max-w-7xl mx-auto w-full">
      <div className="mb-12 md:mb-16 space-y-4">
        <p className="font-mono text-xs uppercase tracking-widest text-red-500">Experience</p>
        <h2 className="text-4xl md:text-6xl font-black tracking-tighter">Work and Projects</h2>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
        {experiences.map((experience) => (
          <NetflixGlowCard key={experience.company} className="h-full p-5 md:p-7">
            <div className="relative z-10 flex h-full flex-col gap-5">
              <div className="space-y-2">
                <h3 className="text-xl md:text-2xl font-black tracking-tight text-white">
                  {experience.company}
                </h3>
                <p className="text-xs font-mono uppercase tracking-wider text-red-400">
                  {experience.role}
                  {experience.period ? ` · ${experience.period}` : ''}
                </p>
                <p className="text-sm text-white/65 font-light leading-relaxed">
                  {experience.description}
                </p>
              </div>
              {experience.bullets && (
                <ul className="space-y-2.5 text-sm text-white/75 font-light leading-relaxed">
                  {experience.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span className="text-red-500 font-bold">&#8250;</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
              {experience.gigUrl && (
                <a
                  href={experience.gigUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-11 mt-auto inline-flex items-center justify-center rounded bg-red-600 px-5 py-3 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-red-700"
                >
                  View my Fiverr gig
                </a>
              )}
            </div>
          </NetflixGlowCard>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;