import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Contact = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '20%']);

  return (
    <section ref={ref} id="contact" className="bg-[#0b1f39] w-full min-h-screen relative overflow-x-hidden flex items-end scroll-mt-24 pt-28 md:pt-32 pb-28 md:pb-0 border-t border-white/10 select-none">
      
      {/* Background Cinematic Red Ambient Glow */}
      <span id="hire" className="absolute top-0"></span>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/15 rounded-full blur-[160px] pointer-events-none z-0"></div>

      {/* Huge Background Parallax Netflix Watermark Text */}
      <motion.div 
        style={{ y }}
        className="absolute top-0 left-0 w-full h-full flex flex-col justify-start items-center overflow-hidden pointer-events-none z-0 pt-16 md:pt-12 opacity-10"
      >
        <h1 
          className="text-[25vw] leading-[0.75] font-black text-red-600 uppercase tracking-tighter select-none scale-y-[1.6] origin-top"
          style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
        >
          CONTACT
        </h1>
      </motion.div>

      {/* Contact card overlay */}
      <div className="relative z-10 w-full flex justify-end items-end">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="bg-[#102643] border-t border-l border-white/15 w-full md:w-[90%] lg:w-[82%] p-5 md:p-16 text-white flex flex-col justify-between rounded-tl-[2rem] md:rounded-tl-[3rem] shadow-[0_-25px_60px_rgba(0,0,0,0.9)] relative overflow-hidden"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent opacity-90 pointer-events-none" />

          <div className="flex items-center justify-between mb-12 md:mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded bg-red-600/10 border border-red-600/30 text-xs font-mono uppercase tracking-widest text-red-500">
              <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping" />
              <span>EPISODE 04 // GET IN TOUCH</span>
            </div>
          </div>
          <div className="max-w-3xl space-y-6">
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white">
              Let us build your system.
            </h2>
            <p className="text-sm md:text-base text-white/70 font-light leading-relaxed">
              Have a website, app or ERP idea, or a business still running on Excel and WhatsApp? Message me on LinkedIn or Fiverr and tell me what is taking your team's time. I will reply with honest next steps.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-3">
              <a
                href="https://www.linkedin.com/in/abdul-fatah-chandio/"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 px-6 py-3 rounded bg-amber-700 text-white font-bold uppercase tracking-widest text-xs inline-flex items-center justify-center hover:bg-amber-800 transition-colors"
              >
                Message on LinkedIn
              </a>
              <a
                href="https://www.fiverr.com/s/d0Nakaa"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 px-6 py-3 rounded border border-amber-500/70 bg-amber-900/30 text-white font-bold uppercase tracking-widest text-xs inline-flex items-center justify-center hover:bg-amber-800 transition-colors"
              >
                View my Fiverr gig
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;