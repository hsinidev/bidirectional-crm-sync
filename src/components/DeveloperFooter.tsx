import React from 'react';
import { Globe, Github, Mail, ShieldCheck } from 'lucide-react';

export const DeveloperFooter: React.FC = () => {
  return (
    <footer className="h-10 bg-[#070b16] border-t border-[#1e293b] px-4 flex items-center justify-between text-xs text-[#94a3b8] select-none relative z-20">
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-1.5">
          <img 
            src="/profile.png" 
            alt="HSINI MOHAMED" 
            className="w-5 h-5 rounded-full border border-[#06b6d4] object-cover"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
          <span className="font-semibold text-white tracking-wide">HSINI MOHAMED</span>
        </div>
        <span className="text-[#1e293b]">|</span>
        <span className="hidden sm:inline text-[11px] text-[#94a3b8]">Lead Systems Architect</span>
        <span className="text-[#1e293b]">|</span>
        <div className="flex items-center space-x-1 text-[#10b981] text-[11px]">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Quantum Sync v0.1.0 • Offline Standalone</span>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <a
          href="https://hsini.dev"
          target="_blank"
          rel="noreferrer"
          className="flex items-center space-x-1 text-white hover:text-[#06b6d4] transition font-mono text-[11px]"
        >
          <Globe className="w-3.5 h-3.5 text-[#06b6d4]" />
          <span>hsini.dev</span>
        </a>
        <a
          href="https://github.com/hsinidev"
          target="_blank"
          rel="noreferrer"
          className="text-[#94a3b8] hover:text-white transition"
          title="GitHub @hsinidev"
        >
          <Github className="w-3.5 h-3.5" />
        </a>
        <a
          href="mailto:contact@hsini.dev"
          className="text-[#94a3b8] hover:text-white transition"
          title="contact@hsini.dev"
        >
          <Mail className="w-3.5 h-3.5" />
        </a>
      </div>
    </footer>
  );
};
