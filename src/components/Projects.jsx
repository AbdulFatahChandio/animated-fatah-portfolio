import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projectsData = [
  {
    title: 'The Common Room Library',
    tag: 'Animated Website',
    description:
      'An animated library website with an editorial look. The hero animates READ. BORROW. RETURN. REPEAT. word by word, with smooth scrolling and book sections that feel like a product, not a plain catalogue.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Motion', 'Lenis'],
    liveUrl: 'https://animated-library-front.vercel.app/',
  },
  {
    title: 'E-commerce Backend Systems',
    tag: 'TeamX Work',
    description:
      'Backend systems for online stores. Product, order and customer APIs, database design, and Stripe and Paymennt payments, deployed with AWS. Shown generically to respect client privacy.',
    tags: ['Node.js', 'NestJS', 'PostgreSQL', 'Stripe', 'Paymennt', 'AWS'],
  },
  {
    title: 'LRC Library Management System',
    tag: 'Freelance Project',
    description:
      'A library system for managing borrowers, borrowing history, staff reports and monthly statistics, with Excel import and export and English and Urdu search.',
    tags: ['React', 'REST APIs', 'Excel Import/Export', 'PDF Reports'],
  },
  {
    title: 'ERP and Business Dashboards',
    tag: 'Business Systems',
    description:
      'Dashboard systems that replace Excel sheets and manual registers. Roles, records, search, reports and daily operations in one place.',
    tags: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'Docker'],
  },
  {
    title: 'Rice Mill Management System',
    tag: 'Team Project',
    description:
      'A management system for a rice mill covering stock, purchases, sales and records across 24 entities, with a single admin login. Built with a team of four and presented successfully.',
    tags: ['React', 'Node.js', 'MySQL', 'Docker'],
  },
];

const projectCardShellClass =
  "block w-full h-full rounded-[24px] overflow-hidden border border-white/15 bg-[#102643]/95 backdrop-blur-2xl shadow-[0_25px_50px_rgba(0,0,0,0.9)] transition-all duration-500 group hover:scale-[1.04] hover:border-red-600 hover:shadow-[0_35px_80px_rgba(245,158,11,0.35)] hover:-translate-y-2 relative z-10 p-6 md:p-7 flex flex-col justify-between";

const projectCardMobileClass =
  "block w-full h-full rounded-[24px] overflow-hidden border border-white/15 bg-[#102643] p-6 flex flex-col justify-between shadow-[0_20px_40px_rgba(0,0,0,0.9)] group";

function ProjectCardBody({ project }) {
  return (
    <>
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-red-500 bg-red-600/10 px-2.5 py-1 rounded border border-red-600/20">
          {project.tag}
        </span>
      </div>
      <div className="space-y-2 my-auto">
        <h3 className="text-2xl font-black text-white tracking-tight group-hover:text-red-500 transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-xs text-white/70 font-light leading-relaxed">
          {project.description}
        </p>
      </div>
      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
        {project.tags.map((tag, tIdx) => (
          <span key={tIdx} className="text-[10px] font-mono text-white/70 bg-white/5 px-2 py-0.5 rounded group-hover:border-red-600/30 transition-colors">
            {tag}
          </span>
        ))}
      </div>
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-11 mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white hover:text-red-500 transition-colors"
        >
          View Live Site
          <span aria-hidden="true">&#8599;</span>
        </a>
      )}
      <div className="absolute bottom-4 right-4 w-2 h-2 rounded-full bg-red-600 group-hover:shadow-[0_0_15px_#f59e0b] transition-all" />
    </>
  );
}

const Projects = () => {
  const containerRef = useRef(null);
  const folderBackRef = useRef(null);
  const folderFrontRef = useRef(null);
  const cardsRef = useRef([]);
  const mobileCardsRef = useRef([]);
  const mobileCarouselRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Set initial origins (Centered in viewport)
      gsap.set([folderBackRef.current, folderFrontRef.current], { 
        xPercent: -50, 
        yPercent: -50 
      });
      gsap.set(folderFrontRef.current, { transformOrigin: "bottom center" });
      
      const getGridPos = (index) => {
        const cols = 3;
        const count = projectsData.length;
        const rowIndex = Math.floor(index / cols);
        const colInRow = index % cols;
        const itemsInRow = Math.min(cols, count - rowIndex * cols);
        const col = colInRow + (cols - itemsInRow) / 2;
        const rows = Math.ceil(count / cols);
        const row = rowIndex - (rows - 1) / 2 + 1;
        return { row, col };
      };

      cardsRef.current.forEach((card) => {
        gsap.set(card, {
          xPercent: -50,
          yPercent: -50,
          rotation: gsap.utils.random(-6, 6),
          scale: 0.85,
          x: 0,
          y: 0,
        });
      });

      let mm = gsap.matchMedia();

      mm.add({
        isDesktop: "(min-width: 768px)",
        isMobile: "(max-width: 767px)"
      }, (context) => {
        let { isDesktop, isMobile } = context.conditions;

        if (isDesktop) {
          let floatTween;

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 50%", 
              end: "bottom 50%",
              toggleActions: "play reverse play reverse",
              onEnter: () => { if (floatTween) floatTween.kill(); },
              onEnterBack: () => { if (floatTween) floatTween.kill(); },
              onLeave: () => { if (floatTween) floatTween.kill(); },
              onLeaveBack: () => { if (floatTween) floatTween.kill(); }
            },
            onComplete: () => {
              floatTween = gsap.to(cardsRef.current, {
                y: "+=12",
                rotation: "+=1",
                duration: 3.5,
                yoyo: true,
                repeat: -1,
                ease: "sine.inOut",
                stagger: { amount: 1.5, from: "random" }
              });
            }
          });

          // 1. Folder opens with smooth rotation
          tl.to(folderFrontRef.current, {
            rotationX: -130,
            duration: 1.2,
            ease: "power3.inOut"
          });

          // 2. Cards rise up collectively
          tl.to(cardsRef.current, {
            y: -140,
            scale: 0.9,
            zIndex: 70,
            duration: 0.6,
            stagger: 0.04,
            ease: "back.out(1.2)"
          }, "-=0.6");

          // 3. Cards magically spread out into an ultra-clean blockbuster grid layout
          tl.to(cardsRef.current, {
            x: (i) => {
              const w = Math.max(...cardsRef.current.map(c => c?.offsetWidth || 0)) || 360;
              const gap = 40;
              const { col } = getGridPos(i);
              return (col - 1) * (w + gap);
            },
            y: (i) => {
              const h = Math.max(...cardsRef.current.map(c => c?.offsetHeight || 0)) || 240;
              const gap = 40;
              const { row } = getGridPos(i);
              return (row - 1) * (h + gap);
            },
            rotation: () => gsap.utils.random(-3, 3),
            scale: 1,
            duration: 1.4,
            stagger: { amount: 0.4, from: "center" },
            ease: "expo.out"
          }, "-=0.2");
        }

        if (isMobile) {
          mobileCardsRef.current.forEach((card) => {
            gsap.set(card, {
              x: 0,
              y: 0,
              scale: 1,
              opacity: 1,
              rotation: 0
            });
          });
          if (mobileCarouselRef.current) {
            mobileCarouselRef.current.style.overflowX = 'auto';
            mobileCarouselRef.current.style.pointerEvents = 'auto';
          }
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={containerRef} className="bg-[#0b1f39] min-h-0 md:min-h-[240vh] relative font-sans overflow-x-clip text-white w-full flex flex-col items-center justify-center py-16 md:py-40 select-none">
      
      {/* Background Netflix Cinematic Title Watermark */}
      <div className="absolute top-10 left-0 w-full flex items-start justify-center pointer-events-none z-0">
        <h1 className="text-[14vw] sm:text-[17vw] md:text-[20vw] font-black text-white/[0.03] tracking-tighter leading-none whitespace-nowrap uppercase">
          ORIGINALS
        </h1>
      </div>

      {/* Ambient Crimson Glow behind folder */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[55vw] h-[55vw] bg-red-600/15 rounded-full blur-[160px] pointer-events-none z-0" />

      {/* Main Perspective Container */}
      <div className="mt-12 relative w-full max-w-7xl h-full hidden md:flex items-center justify-center perspective-[2000px] z-10">
        
        {/* Origin Container */}
        <div className="relative w-0 h-0 transform-style-3d">
          
          {/* Folder Back */}
          <div 
            ref={folderBackRef}
            className="absolute w-[85vw] md:w-[32vw] max-w-[380px] aspect-video bg-[#102643] rounded-[24px] border border-red-600/40 shadow-[0_20px_50px_rgba(245,158,11,0.25)] flex items-center justify-center"
            style={{ zIndex: 5 }}
          >
            <div className="absolute -top-6 left-6 w-32 h-8 bg-[#1f1f1f] rounded-t-xl border-t border-red-600/30" />
            <div className="relative z-10 text-red-600 font-mono font-black text-2xl tracking-widest uppercase opacity-60">
              ARCHIVE_SLOTS
            </div>
          </div>

          {/* Desktop Project Cards */}
          {projectsData.map((project, i) => (
            <div 
              key={i}
              ref={el => cardsRef.current[i] = el}
              className="hidden md:block absolute w-[80vw] md:w-[33vw] max-w-[380px] min-h-[360px] will-change-transform"
              style={{ zIndex: 10 + i }}
            >
              <div className={projectCardShellClass} aria-label={project.title}>
                <ProjectCardBody project={project} />
              </div>
            </div>
          ))}

          {/* Folder Front Flap */}
          <div 
            ref={folderFrontRef}
            className="absolute w-[85vw] md:w-[32vw] max-w-[380px] aspect-video pointer-events-none will-change-transform"
            style={{ zIndex: 60 }}
          >
            <div className="absolute bottom-0 w-full h-[85%] bg-[#1c1c1c] rounded-b-[24px] rounded-t-md shadow-[0_-5px_20px_rgba(0,0,0,0.8)] flex flex-col justify-end p-6 border-t border-red-600/40">
              <div className="w-20 h-1.5 bg-white/20 rounded-full mx-auto mb-2" />
            </div>
          </div>

        </div>
      </div>

      {/* Mobile Swipeable Carousel */}
      <div 
        ref={mobileCarouselRef}
        className="md:hidden relative w-full h-auto py-6 flex items-stretch gap-4 px-4 z-10 snap-x snap-mandatory overflow-x-auto pointer-events-auto hide-scrollbar"
      >
        <style>{`
          .hide-scrollbar::-webkit-scrollbar { display: none; }
          .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        `}</style>
        {projectsData.map((project, i) => (
          <div 
            key={`mob-${i}`}
            ref={el => mobileCardsRef.current[i] = el}
            className="shrink-0 w-[calc(100vw-3.5rem)] max-w-[340px] min-h-[360px] snap-center will-change-transform relative z-10"
          >
            <div className={projectCardMobileClass} aria-label={project.title}>
              <ProjectCardBody project={project} />
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

export default Projects;