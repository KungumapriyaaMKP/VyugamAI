import React from 'react';
import { MapPin, Award, UserCheck, Users } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="bg-[#061826] text-slate-300 pt-16 pb-8 border-t border-slate-800 relative z-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* 4-Column Clean Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-12">
          
          {/* Col 1: Brand & Bio */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-12 bg-white px-2.5 py-1 rounded-none border border-slate-700/80 shadow-md shrink-0 flex items-center justify-center">
                <img
                  src="/sece_logo/vyugam-logo.png"
                  alt="Vyugam AI Official Logo"
                  className="h-10 w-auto object-contain"
                />
              </div>
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-white uppercase leading-none">
                  VYUGAM AI <span className="text-sky-400">HACKATHON</span>
                </h3>
                <p className="text-[11px] text-slate-400 font-medium mt-1">
                  Department of AI &amp; DS &bull; Sri Eshwar
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Premier hackathon organized by Sri Eshwar College of Engineering, fostering cutting-edge artificial intelligence, hardware, and software innovations with direct mentorship from industry leaders.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-base font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-3 text-sm text-slate-300 font-medium">
              <li>
                <button 
                  onClick={() => setActiveTab('home')} 
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActiveTab('about')} 
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActiveTab('problems')} 
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Problem Statements
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActiveTab('process')} 
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Timeline & Process
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActiveTab('faq')} 
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  FAQs
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActiveTab('contact')} 
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Innovation Sectors */}
          <div>
            <h4 className="text-base font-bold text-white mb-4">Innovation Sectors</h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-slate-300 font-medium">
              <li className="hover:text-white transition-colors cursor-default">Industry</li>
              <li className="hover:text-white transition-colors cursor-default">Healthcare</li>
              <li className="hover:text-white transition-colors cursor-default">Agriculture</li>
              <li className="hover:text-white transition-colors cursor-default">Automobile</li>
              <li className="hover:text-white transition-colors cursor-default">Robotics and Drones</li>
              <li className="hover:text-white transition-colors cursor-default">EdTech</li>
              <li className="hover:text-white transition-colors cursor-default">Smart City</li>
              <li className="hover:text-white transition-colors cursor-default">IoT</li>
            </ul>
          </div>

          {/* Col 4: Contact Hub */}
          <div>
            <h4 className="text-base font-bold text-white mb-4">Contact Hub</h4>
            <div className="space-y-3.5 text-sm text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <a
                    href="https://sece.ac.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-sky-400 hover:underline transition-colors font-semibold text-white block"
                    title="Sri Eshwar College of Engineering Official Website"
                  >
                    Sri Eshwar College of Engineering
                  </a>
                  <span className="text-xs text-slate-400">COIMBATORE - 641 202</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Organizing Committee: Convenor, Faculty & Student Coordinators */}
        <div className="py-8 border-t border-slate-800/80 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900/50 border border-slate-800/90 p-5 space-y-2.5">
            <h4 className="text-sm font-bold text-white flex items-center gap-2 uppercase tracking-wider">
              <Award className="w-4 h-4 text-purple-400 shrink-0" />
              <span>Convenor</span>
            </h4>
            <ol className="space-y-1.5 text-sm text-slate-300 font-medium">
              <li>1. Dr. G. Sathish Kumar, HoD/AI&amp;DS</li>
            </ol>
          </div>

          <div className="bg-slate-900/50 border border-slate-800/90 p-5 space-y-2.5">
            <h4 className="text-sm font-bold text-white flex items-center gap-2 uppercase tracking-wider">
              <UserCheck className="w-4 h-4 text-purple-400 shrink-0" />
              <span>Faculty Co-ordinator</span>
            </h4>
            <ol className="space-y-1.5 text-sm text-slate-300 font-medium">
              <li>1. Dr. G. Shobana, ASP/AI&amp;DS</li>
              <li>2. Mr. R. Divakar, AP/AI&amp;DS</li>
            </ol>
          </div>

          <div className="bg-slate-900/50 border border-slate-800/90 p-5 space-y-3">
            <h4 className="text-sm font-bold text-white flex items-center gap-2 uppercase tracking-wider">
              <Users className="w-4 h-4 text-purple-400 shrink-0" />
              <span>Student Coordinators</span>
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300 font-medium">
              {[
                {
                  name: 'Kungumapriyaa M',
                  phone: '7867896369',
                  linkedin: 'https://www.linkedin.com/in/kungumapriyaa-m/',
                },
                {
                  name: 'Vignesh R',
                  phone: '9626972193',
                  linkedin: 'https://www.linkedin.com/in/vignesh-r-988a80381/',
                },
              ].map((coord) => (
                <li key={coord.phone} className="flex items-center justify-between gap-3 flex-wrap">
                  <a
                    href={coord.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-slate-200 hover:text-sky-400 hover:underline transition-colors"
                    title={`${coord.name} — LinkedIn`}
                    aria-label={`${coord.name} LinkedIn profile`}
                  >
                    <span>{coord.name}</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="w-4 h-4 fill-current text-sky-400 shrink-0"
                    >
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                  </a>
                  <a
                    href={`tel:${coord.phone}`}
                    className="font-mono text-sm sm:text-base font-semibold tracking-wide text-purple-300 hover:text-white hover:underline transition-colors"
                  >
                    {coord.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 border-t border-slate-800/80 text-center text-xs text-slate-400 font-normal">
          <p>
            &copy; 2027 VYUGAM AI HACKATHON. All Rights Reserved. | Designed for Excellence.
          </p>
        </div>

      </div>
    </footer>
  );
};
