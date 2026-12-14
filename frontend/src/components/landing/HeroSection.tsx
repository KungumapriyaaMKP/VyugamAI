import React, { useState, useEffect } from 'react';
import { ArrowRight, ArrowDown, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { VyugamTitleEffect } from '../ui/VyugamTitleEffect';
import { CountdownTimer } from '../common/CountdownTimer';
import { TiltCard3D } from '../ui/TiltCard3D';

interface HeroSectionProps {
  setActiveTab: (tab: string) => void;
  onOpenAuthModal?: (mode: 'login' | 'register') => void;
  onWatchIntro?: () => void;
  launchReady?: boolean;
}

const HERO_SLIDES = [
  {
    image: '/hero_slides/slide1_arena.jpg',
    alt: 'VyugamAI Innovation Arena',
    title: 'Hackathon Arena'
  },
  {
    image: '/hero_slides/slide2_robotics.jpg',
    alt: 'AI & Robotics Innovation Lab',
    title: 'Robotics & AI Labs'
  },
  {
    image: '/hero_slides/slide3_teamwork.jpg',
    alt: 'Engineering Teamwork & Sprint',
    title: 'Student Innovation Teams'
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  setActiveTab,
  onWatchIntro,
  launchReady = true,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[82vh] sm:min-h-[90vh] flex flex-col justify-center items-center bg-transparent overflow-hidden border-b border-slate-200/80 pt-8 sm:pt-10 pb-16 sm:pb-20">
      
      {/* Background Slideshow Layer - Rotates every 3 seconds */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === currentSlide;
          return (
            <div
              key={slide.image}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? 'opacity-90' : 'opacity-0'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
                className={`w-full h-full object-cover object-center transition-transform duration-[3500ms] ease-out ${
                  isActive ? 'scale-105' : 'scale-100'
                }`}
              />
            </div>
          );
        })}

        {/* Focused radial spotlight: illuminates only the center behind text without washing out the rest of the arena */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.72)_0%,rgba(243,232,255,0.42)_48%,rgba(147,51,234,0.12)_85%)] pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-100/20 to-[#f3e8ff]/90 pointer-events-none" />

        {/* Subtle 3D Architectural Perspective Floor & Floating Glow */}
        <div
          aria-hidden="true"
          className="vyugam-perspective-floor absolute inset-x-0 bottom-0 h-[55%] opacity-40 pointer-events-none"
        />
        <div className="vyugam-float-slow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-purple-600/22 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Centered Main Hero Stage */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center text-center relative z-10 space-y-6 sm:space-y-7">
        

        {/* Main Title & Subtitle with Staggered Launch Entrance Animation */}
        <div className="space-y-4 max-w-4xl mx-auto">
          {/* Main Title: VYUGAM AI */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.96 }}
            animate={launchReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[clamp(2.35rem,10.5vw,7rem)] font-black text-[#2e1065] leading-none tracking-tight uppercase drop-shadow-[0_4px_30px_rgba(255,255,255,0.95)]"
          >
            <VyugamTitleEffect launchReady={launchReady} />
          </motion.h1>
          
          {/* Tagline: Ideas × Intelligence × Impact */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={launchReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.65, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 font-mono text-[11px] sm:text-sm md:text-base font-black tracking-[0.16em] sm:tracking-[0.3em] uppercase text-purple-900 drop-shadow-xs px-2"
          >
            <span>Ideas</span>
            <span className="text-purple-500 font-bold">×</span>
            <span>Intelligence</span>
            <span className="text-purple-500 font-bold">×</span>
            <span>Impact</span>
          </motion.div>
        </div>

        {/* Action CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={launchReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.65, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-2 w-full sm:w-auto max-w-sm sm:max-w-none mx-auto"
        >
          <button
            onClick={() => setActiveTab('student-portal')}
            className="w-full sm:w-auto justify-center inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 bg-gradient-to-r from-purple-700 via-purple-900 to-[#1e0a3c] hover:from-purple-800 hover:to-indigo-900 text-white text-xs sm:text-sm font-mono font-black tracking-wider uppercase transition-all hover:scale-[1.03] hover:-translate-y-0.5 active:scale-95 shadow-[0_14px_30px_-10px_rgba(88,17,158,0.52),inset_0_1px_0_rgba(255,255,255,0.28)] cursor-pointer rounded-none relative group"
          >
            <span>CREATE TEAM</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => setActiveTab('problems')}
            className="w-full sm:w-auto justify-center inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 bg-white/95 hover:bg-purple-50 text-slate-800 text-xs sm:text-sm font-mono font-black tracking-wider uppercase border border-purple-200/90 transition-all hover:scale-[1.03] hover:-translate-y-0.5 active:scale-95 cursor-pointer shadow-[0_12px_26px_-12px_rgba(46,16,101,0.2),inset_0_1px_0_rgba(255,255,255,0.95)] rounded-none backdrop-blur-sm"
          >
            <span>VIEW PROBLEM STATEMENTS</span>
            <ArrowDown className="w-4 h-4 text-purple-600" />
          </button>

          {onWatchIntro && (
            <button
              onClick={onWatchIntro}
              className="w-full sm:w-auto justify-center inline-flex items-center gap-2 px-6 py-3.5 bg-purple-50/95 hover:bg-purple-100 text-[#2e1065] text-xs sm:text-sm font-mono font-black tracking-wider uppercase border border-purple-200 transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-xs rounded-none backdrop-blur-xs"
            >
              <Play className="w-3.5 h-3.5 fill-[#2e1065]" />
              <span>WATCH INTRO</span>
            </button>
          )}
        </motion.div>

        {/* Live Hackathon Countdown Timer (Centered 3D Elevated Plaque) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={launchReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.65, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-2xl mx-auto pt-2"
        >
          <TiltCard3D maxTilt={2.6} lift={3} perspective={1200} glareOpacity={0.22}>
            <CountdownTimer />
          </TiltCard3D>
        </motion.div>

      </div>

      {/* 3-Second Slideshow Indicator Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 pointer-events-auto">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`transition-all duration-300 rounded-full cursor-pointer ${
              idx === currentSlide
                ? 'w-7 h-1.5 bg-purple-600 shadow-xs'
                : 'w-2 h-1.5 bg-purple-400/60 hover:bg-purple-600'
            }`}
            title={slide.title}
            aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
          />
        ))}
      </div>

    </section>
  );
};

export default HeroSection;
