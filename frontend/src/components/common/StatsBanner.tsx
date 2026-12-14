import React, { useEffect, useState } from 'react';
import { apiClient } from '../../api/client';
import type { LiveStats } from '../../types';
import { CountingNumber } from '@/components/ui/counting-number';
import { ScrollReveal } from './ScrollReveal';
import { TiltCard3D } from '../ui/TiltCard3D';

export const StatsBanner: React.FC = () => {
  const [stats, setStats] = useState<LiveStats>({
    totalTeams: 0,
    totalSubmissions: 0,
    totalStudents: 0,
    totalProblemStatements: 0,
    prizePool: '0',
    collegesParticipating: '0'
  });

  useEffect(() => {
    apiClient.get('/public/live-stats')
      .then(res => {
        if (res.data.success && res.data.stats) {
          setStats(res.data.stats);
        }
      })
      .catch(() => {});
  }, []);

  const items = [
    { 
      label: 'STUDENT INNOVATORS', 
      sub: 'SECE Engineering Participants',
      target: Number(stats.totalStudents) || 0,
      prefix: '',
      suffix: Number(stats.totalStudents) > 0 ? '+' : '',
      iconBg: 'bg-gradient-to-br from-violet-100/80 via-purple-50 to-white border-violet-200/80 shadow-[0_6px_16px_-6px_rgba(124,58,237,0.28)]',
      accentGlow: 'group-hover:shadow-violet-500/10 group-hover:border-violet-300',
      tag: 'Registered',
      emblem: (
        <svg viewBox="0 0 28 28" fill="none" className="w-[26px] h-[26px]" aria-hidden="true">
          <defs>
            <linearGradient id="stat-innovators-grad" x1="4" y1="4" x2="24" y2="24" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4c1d95" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
          </defs>
          <circle cx="11.5" cy="10.5" r="3.4" fill="#8b5cf6" fillOpacity="0.16" stroke="url(#stat-innovators-grad)" strokeWidth="1.75" />
          <path d="M4.75 22.25c0-3.1 2.95-5.25 6.75-5.25s6.75 2.15 6.75 5.25" fill="#8b5cf6" fillOpacity="0.12" stroke="url(#stat-innovators-grad)" strokeWidth="1.75" strokeLinecap="round" />
          <circle cx="19.5" cy="12" r="2.35" stroke="url(#stat-innovators-grad)" strokeWidth="1.55" />
          <path d="M18.75 17.4c2.4.45 4.25 2.05 4.25 4.35" stroke="url(#stat-innovators-grad)" strokeWidth="1.55" strokeLinecap="round" />
          <path d="M21 3.75l.65 1.75 1.75.65-1.75.65L21 8.55l-.65-1.75-1.75-.65 1.75-.65L21 3.75z" fill="#7c3aed" />
        </svg>
      ),
    },
    { 
      label: 'REGISTERED TEAMS', 
      sub: 'Multi-Disciplinary Squads',
      target: Number(stats.totalTeams) || 0,
      prefix: '',
      suffix: Number(stats.totalTeams) > 0 ? '+' : '',
      iconBg: 'bg-gradient-to-br from-indigo-100/80 via-slate-50 to-white border-indigo-200/80 shadow-[0_6px_16px_-6px_rgba(79,70,229,0.26)]',
      accentGlow: 'group-hover:shadow-indigo-500/10 group-hover:border-indigo-300',
      tag: 'Teams Formed',
      emblem: (
        <svg viewBox="0 0 28 28" fill="none" className="w-[26px] h-[26px]" aria-hidden="true">
          <defs>
            <linearGradient id="stat-teams-grad" x1="4" y1="4" x2="24" y2="24" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#312e81" />
              <stop offset="100%" stopColor="#4f46e5" />
            </linearGradient>
          </defs>
          <path d="M14 7.5L20.5 14L14 20.5L7.5 14L14 7.5Z" fill="#6366f1" fillOpacity="0.12" stroke="url(#stat-teams-grad)" strokeWidth="1.65" strokeLinejoin="round" />
          <path d="M14 11.2V16.8M11.2 14H16.8" stroke="#6366f1" strokeWidth="1.45" strokeLinecap="round" />
          <circle cx="14" cy="6.25" r="2.25" fill="#fff" stroke="url(#stat-teams-grad)" strokeWidth="1.65" />
          <circle cx="21.75" cy="14" r="2.25" fill="#fff" stroke="url(#stat-teams-grad)" strokeWidth="1.65" />
          <circle cx="14" cy="21.75" r="2.25" fill="#fff" stroke="url(#stat-teams-grad)" strokeWidth="1.65" />
          <circle cx="6.25" cy="14" r="2.25" fill="#fff" stroke="url(#stat-teams-grad)" strokeWidth="1.65" />
        </svg>
      ),
    },
    { 
      label: 'PROBLEM TRACKS', 
      sub: 'Software & Hardware Challenges',
      target: 8,
      prefix: '',
      suffix: '',
      iconBg: 'bg-gradient-to-br from-sky-100/80 via-blue-50/70 to-white border-sky-200/80 shadow-[0_6px_16px_-6px_rgba(14,116,144,0.24)]',
      accentGlow: 'group-hover:shadow-sky-500/10 group-hover:border-sky-300',
      tag: 'Challenge Tracks',
      emblem: (
        <svg viewBox="0 0 28 28" fill="none" className="w-[26px] h-[26px]" aria-hidden="true">
          <defs>
            <linearGradient id="stat-tracks-grad" x1="4" y1="4" x2="24" y2="24" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0c4a6e" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
          </defs>
          <rect x="7.5" y="7.5" width="13" height="13" rx="3.2" fill="#0ea5e9" fillOpacity="0.14" stroke="url(#stat-tracks-grad)" strokeWidth="1.7" />
          <path d="M14 10.6l2.4 3.4-2.4 3.4-2.4-3.4L14 10.6z" fill="#0284c7" fillOpacity="0.28" stroke="url(#stat-tracks-grad)" strokeWidth="1.45" strokeLinejoin="round" />
          <path d="M11 4.25v3M17 4.25v3M11 20.75v3M17 20.75v3M4.25 11h3M4.25 17h3M20.75 11h3M20.75 17h3" stroke="url(#stat-tracks-grad)" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      ),
    },
    { 
      label: 'TOTAL PRIZE POOL', 
      sub: 'Grand Finale Awards & Seed Grants',
      target: Number(stats.prizePool) || 0,
      prefix: '₹',
      suffix: '',
      iconBg: 'bg-gradient-to-br from-amber-100/80 via-yellow-50/70 to-white border-amber-200/80 shadow-[0_6px_16px_-6px_rgba(217,119,6,0.28)]',
      accentGlow: 'group-hover:shadow-amber-500/10 group-hover:border-amber-300',
      tag: 'Cash Rewards',
      emblem: (
        <svg viewBox="0 0 28 28" fill="none" className="w-[26px] h-[26px]" aria-hidden="true">
          <defs>
            <linearGradient id="stat-prize-grad" x1="5" y1="4" x2="23" y2="24" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#92400e" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
          </defs>
          <path d="M8.5 5.5h11v5.25a5.5 5.5 0 0 1-11 0V5.5z" fill="#f59e0b" fillOpacity="0.2" stroke="url(#stat-prize-grad)" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M8.5 7.25H5.75a1.5 1.5 0 0 0-1.5 1.5v1.1a3 3 0 0 0 3 3h1.35M19.5 7.25h2.75a1.5 1.5 0 0 1 1.5 1.5v1.1a3 3 0 0 1-3 3h-1.35" stroke="url(#stat-prize-grad)" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14 16.25v4.25M10 22.5h8" stroke="url(#stat-prize-grad)" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M14 8.2l.65 1.35 1.5.22-1.08 1.05.25 1.48-1.32-.7-1.32.7.25-1.48-1.08-1.05 1.5-.22L14 8.2z" fill="#d97706" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-10 bg-gradient-to-b from-purple-50/55 via-white/50 to-purple-100/50 backdrop-blur-[2px] border-y border-purple-300/70 relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#9333ea_0.5px,transparent_0.5px)] opacity-[0.06] [background-size:16px_16px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, idx) => (
            <ScrollReveal
              key={idx}
              delay={idx * 80}
              distance={20}
              duration={600}
              className="h-full"
            >
              <TiltCard3D
                maxTilt={4.5}
                lift={5}
                perspective={1100}
                glareOpacity={0.26}
                className={`relative vyugam-3d-surface backdrop-blur-md p-6 rounded-2xl border border-purple-200/80 ring-1 ring-inset ring-white/95 h-full flex flex-col justify-between group overflow-hidden ${item.accentGlow}`}
              >
                {/* Subtle hover gradient blob */}
                <div className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-purple-500/5 group-hover:bg-purple-500/10 blur-xl transition-all duration-500 pointer-events-none" />

                {/* Card Header: Bespoke Duotone Emblem & Live Badge */}
                <div className="flex items-center justify-between relative z-10 [transform:translateZ(18px)]">
                  <div className={`relative w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-2xl border flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:-translate-y-0.5 ring-1 ring-inset ring-white/90 ${item.iconBg}`}>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/75 via-transparent to-transparent"
                    />
                    <span className="relative z-10 flex items-center justify-center">
                      {item.emblem}
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-none text-[11px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-300 group-hover:bg-purple-50 group-hover:text-purple-800 group-hover:border-purple-300 transition-colors">
                    <span className="relative flex h-2 w-2 items-center justify-center">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                    </span>
                    <span>{item.tag}</span>
                  </div>
                </div>

                {/* Metric Display */}
                <div className="mt-5 relative z-10 [transform:translateZ(12px)]">
                  <div className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 font-sans flex items-baseline">
                    {item.prefix && (
                      <span className="text-2xl sm:text-3xl font-extrabold text-purple-700 mr-0.5">
                        {item.prefix}
                      </span>
                    )}
                    <CountingNumber 
                      target={item.target} 
                      transition={{ duration: 1.8, ease: "easeOut", type: "tween" }} 
                    />
                    {item.suffix && (
                      <span className="text-2xl sm:text-3xl font-extrabold text-purple-700 ml-0.5">
                        {item.suffix}
                      </span>
                    )}
                  </div>

                  <div className="text-xs sm:text-sm font-bold text-slate-800 tracking-wider uppercase mt-2">
                    {item.label}
                  </div>

                  <div className="text-xs text-slate-500 font-medium leading-relaxed mt-0.5">
                    {item.sub}
                  </div>
                </div>

                {/* Bottom Accent Bar on hover */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-purple-500/0 to-transparent group-hover:via-purple-600 transition-all duration-300" />
              </TiltCard3D>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsBanner;
