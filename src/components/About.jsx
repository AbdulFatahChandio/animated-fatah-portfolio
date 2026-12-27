import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import NetflixGlowCard from './NetflixGlowCard';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.fromTo(
      cardRefs.current,
      { y: 80, opacity: 0, scale: 0.95 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1,
        stagger: 0.2,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, []);

  const addToRefs = (el) => {
    if (el && !cardRefs.current.includes(el)) {
      cardRefs.current.push(el);
    }
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[#081b33] text-white py-28 md:py-36 px-5 md:px-14 flex flex-col justify-center select-none overflow-x-hidden"
    >
      <div className="absolute top-1/4 left-10 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-red-900/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto w-full space-y-20">
        <div className="flex flex-col items-start space-y-5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded bg-[#102643]/90 backdrop-blur-2xl border border-red-600/40 text-xs font-mono uppercase tracking-widest text-white shadow-2xl">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
            <span className="text-red-500 font-bold">EPISODE 01</span>
            <span className="text-white/40">|</span>
            <span>ABOUT THE DEVELOPER</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white">
            ABOUT <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-600 to-red-700 drop-shadow-[0_0_30px_rgba(245,158,11,0.4)]">
              ABDUL FATAH.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div ref={addToRefs}>
            <NetflixGlowCard className="p-5 md:p-12 relative">
              <div className="absolute top-0 right-0 p-8 text-white/5 font-mono text-7xl font-black pointer-events-none">
                01
              </div>
              <div className="relative z-10 space-y-5 max-w-5xl">
                <p className="text-lg md:text-xl font-medium text-white/90 leading-relaxed break-words">
                  I am Abdul Fatah, a Fullstack Developer based in Karachi, Pakistan. I work at TeamX Pakistan as a Backend Developer and Fullstack Developer, and I also take freelance projects.
                </p>
                <p className="text-sm md:text-base text-white/60 font-light leading-relaxed">
                  On the backend I design APIs and databases, connect payment gateways and deploy on AWS. On the frontend I build fast React and Next.js interfaces that real staff can use every day. I have built e-commerce systems, a library management system, ERP-style dashboards and animated marketing websites.
                </p>
                <p className="text-sm md:text-base text-white/60 font-light leading-relaxed">
                  If your business runs on manual registers, Excel sheets or WhatsApp messages, I can turn that work into one clean system.
                </p>
              </div>
            </NetflixGlowCard>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
