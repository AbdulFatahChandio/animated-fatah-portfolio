import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import NetflixGlowCard from './NetflixGlowCard';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: 'Websites',
    description: 'Fast business websites that load quickly and bring enquiries, built with Next.js and React.',
  },
  {
    title: 'Web Apps and Dashboards',
    description: 'Admin panels and dashboards for orders, customers, stock and reports.',
  },
  {
    title: 'ERP Systems',
    description: 'One system for records, roles, reports and daily operations, instead of scattered Excel files.',
  },
  {
    title: 'E-commerce Backends',
    description: 'Product, cart, order and payment APIs with Stripe and Paymennt integration.',
  },
  {
    title: 'APIs and Databases',
    description: 'Node.js and NestJS APIs with PostgreSQL or MySQL, designed to stay clean as the business grows.',
  },
  {
    title: 'Automation',
    description: 'Workflows that remove repeated manual work, like order handling and report generation.',
  },
];

const Services = () => {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    gsap.fromTo(
      cardRefs.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      }
    );
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative w-full bg-[#0b0b0b] text-white py-28 md:py-36 px-5 md:px-14 overflow-hidden"
    >
      <div className="absolute top-1/4 right-10 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="mb-12 md:mb-16 space-y-4">
          <p className="font-mono text-xs uppercase tracking-widest text-red-500">Services</p>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter">What I Build</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, index) => (
            <div key={service.title} ref={(el) => { if (el) cardRefs.current[index] = el; }}>
              <NetflixGlowCard className="h-full min-h-[210px] p-6 md:p-8">
                <div className="relative z-10 space-y-4">
                  <h3 className="text-xl md:text-2xl font-black tracking-tight text-white">
                    {service.title}
                  </h3>
                  <p className="text-sm md:text-base text-white/65 font-light leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </NetflixGlowCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
