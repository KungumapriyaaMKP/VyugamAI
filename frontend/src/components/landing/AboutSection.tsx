import React from 'react';
import { ChevronUp } from 'lucide-react';
import { ScrollReveal } from '../common/ScrollReveal';
import { TiltCard3D } from '../ui/TiltCard3D';

export const AboutSection: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="about" className="py-16 sm:py-20 bg-gradient-to-b from-white/55 via-purple-50/50 to-white/55 backdrop-blur-[2px] border-y border-purple-300/70 relative scroll-mt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header Style */}
        <ScrollReveal direction="up" distance={20} duration={700} className="text-center max-w-3xl mx-auto space-y-3">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-serif">
            Why <span className="text-[#2e1065]">VyugamAI</span>?
          </h2>

          <p className="text-xs sm:text-sm text-purple-600 font-bold tracking-wide">
            Ideas &times; Intelligence &times; Impact
          </p>
        </ScrollReveal>

        {/* Narrative & Story Section (3D Floating Glass Monolith) */}
        <ScrollReveal direction="up" distance={24} delay={100} duration={750} className="max-w-4xl mx-auto">
          <TiltCard3D
            maxTilt={2.2}
            lift={4}
            perspective={1300}
            glareOpacity={0.22}
            className="vyugam-3d-surface backdrop-blur-md border border-purple-200/85 ring-1 ring-inset ring-white/95 p-6 sm:p-10 relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#6D15C2]/70 to-transparent"
            />
            <div className="space-y-6 text-slate-800 text-sm sm:text-base leading-relaxed relative z-10 [transform:translateZ(12px)]">
              <p className="font-serif text-base sm:text-lg text-slate-900 leading-relaxed font-normal">
                VyugamAI is our flagship internal innovation hackathon, specially organized for the students of the Department of Artificial Intelligence &amp; Data Science at Sri Eshwar College of Engineering. Conceived to cultivate an active culture of applied AI research and hands-on engineering, VyugamAI gives AI &amp; DS students a dedicated platform to transform machine learning, data science, and intelligent systems concepts into real-world solutions across industry, healthcare, smart cities, and edge computing.
              </p>

              <p className="text-slate-600 leading-relaxed">
                Tailored especially for aspiring AI &amp; DS engineers across all academic years, VyugamAI empowers student squads to ideate boldly, architect end-to-end software and hardware prototypes, and refine their builds under direct AI &amp; DS faculty and industry mentorship. Serving as a launchpad for practical skills, strong project portfolios, and research incubation at Sri Eshwar, it prepares our AI &amp; DS innovators to lead in modern deep-tech ecosystems.
              </p>
            </div>
          </TiltCard3D>
        </ScrollReveal>

      </div>

      {/* Floating Scroll to Top Button */}
      <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6">
        <button
          onClick={scrollToTop}
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-none bg-[#2e1065] hover:bg-purple-900 text-white flex items-center justify-center transition-all shadow-md cursor-pointer"
          title="Scroll to top"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      </div>

    </section>
  );
};

export default AboutSection;
