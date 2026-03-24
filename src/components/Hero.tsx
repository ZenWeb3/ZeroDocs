'use client';

import { useState } from 'react';
import { ArrowRight, Link as LinkIcon } from 'lucide-react';

interface HeroProps {
  onGenerate: (url: string) => void;
}

export default function Hero({ onGenerate }: HeroProps) {
  const [url, setUrl] = useState('');
  const [isShaking, setIsShaking] = useState(false);

  const handleGenerate = () => {
    if (!url.trim()) {
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
      return;
    }
    onGenerate(url);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center text-center px-6 pt-32 pb-20 overflow-hidden">
      {/* Gradient glow arc at bottom */}
      <div 
        className="absolute bottom-[-200px] left-1/2 -translate-x-1/2 w-[1200px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(88,166,255,0.15) 0%, rgba(88,166,255,0.05) 40%, transparent 70%)',
        }}
      />
      
      {/* Star field across the arc */}
      <div className="absolute bottom-0 left-0 right-0 h-[350px] pointer-events-none">
        {/* Dense bottom row */}
        <div className="absolute w-1 h-1 bg-white rounded-full bottom-[8%] left-[8%] opacity-70 animate-twinkle" />
        <div className="absolute w-1.5 h-1.5 bg-[#58A6FF] rounded-full bottom-[12%] left-[12%] opacity-90 animate-twinkle shadow-[0_0_8px_2px_rgba(88,166,255,0.6)]" style={{ animationDelay: '0.3s' }} />
        <div className="absolute w-1 h-1 bg-white rounded-full bottom-[6%] left-[16%] opacity-60 animate-twinkle" style={{ animationDelay: '0.7s' }} />
        <div className="absolute w-1 h-1 bg-[#A371F7] rounded-full bottom-[15%] left-[20%] opacity-80 animate-twinkle shadow-[0_0_6px_2px_rgba(163,113,247,0.5)]" style={{ animationDelay: '1.1s' }} />
        <div className="absolute w-1 h-1 bg-white rounded-full bottom-[10%] left-[24%] opacity-50 animate-twinkle" style={{ animationDelay: '0.5s' }} />
        <div className="absolute w-1.5 h-1.5 bg-[#58A6FF] rounded-full bottom-[18%] left-[28%] opacity-80 animate-twinkle shadow-[0_0_8px_2px_rgba(88,166,255,0.6)]" style={{ animationDelay: '1.5s' }} />
        <div className="absolute w-1 h-1 bg-white rounded-full bottom-[8%] left-[32%] opacity-60 animate-twinkle" style={{ animationDelay: '0.2s' }} />
        <div className="absolute w-1 h-1 bg-[#3FB950] rounded-full bottom-[22%] left-[36%] opacity-70 animate-twinkle shadow-[0_0_6px_2px_rgba(63,185,80,0.5)]" style={{ animationDelay: '0.9s' }} />
        <div className="absolute w-1 h-1 bg-white rounded-full bottom-[14%] left-[40%] opacity-50 animate-twinkle" style={{ animationDelay: '1.3s' }} />
        
        {/* Center - brightest cluster */}
        <div className="absolute w-2 h-2 bg-[#58A6FF] rounded-full bottom-[25%] left-[44%] opacity-100 animate-twinkle shadow-[0_0_12px_4px_rgba(88,166,255,0.7)]" style={{ animationDelay: '0.1s' }} />
        <div className="absolute w-1 h-1 bg-white rounded-full bottom-[18%] left-[47%] opacity-70 animate-twinkle" style={{ animationDelay: '0.6s' }} />
        <div className="absolute w-2.5 h-2.5 bg-white rounded-full bottom-[28%] left-[50%] opacity-100 animate-twinkle shadow-[0_0_15px_5px_rgba(255,255,255,0.5)]" style={{ animationDelay: '0.4s' }} />
        <div className="absolute w-1.5 h-1.5 bg-[#A371F7] rounded-full bottom-[20%] left-[53%] opacity-90 animate-twinkle shadow-[0_0_10px_3px_rgba(163,113,247,0.6)]" style={{ animationDelay: '1.0s' }} />
        <div className="absolute w-2 h-2 bg-[#58A6FF] rounded-full bottom-[24%] left-[56%] opacity-90 animate-twinkle shadow-[0_0_12px_4px_rgba(88,166,255,0.7)]" style={{ animationDelay: '0.8s' }} />
        
        {/* Right side */}
        <div className="absolute w-1 h-1 bg-white rounded-full bottom-[16%] left-[60%] opacity-60 animate-twinkle" style={{ animationDelay: '1.4s' }} />
        <div className="absolute w-1.5 h-1.5 bg-[#58A6FF] rounded-full bottom-[20%] left-[64%] opacity-80 animate-twinkle shadow-[0_0_8px_2px_rgba(88,166,255,0.6)]" style={{ animationDelay: '0.3s' }} />
        <div className="absolute w-1 h-1 bg-white rounded-full bottom-[12%] left-[68%] opacity-50 animate-twinkle" style={{ animationDelay: '1.7s' }} />
        <div className="absolute w-1 h-1 bg-[#3FB950] rounded-full bottom-[18%] left-[72%] opacity-70 animate-twinkle shadow-[0_0_6px_2px_rgba(63,185,80,0.5)]" style={{ animationDelay: '0.5s' }} />
        <div className="absolute w-1 h-1 bg-white rounded-full bottom-[8%] left-[76%] opacity-60 animate-twinkle" style={{ animationDelay: '1.2s' }} />
        <div className="absolute w-1.5 h-1.5 bg-[#A371F7] rounded-full bottom-[14%] left-[80%] opacity-80 animate-twinkle shadow-[0_0_8px_2px_rgba(163,113,247,0.5)]" style={{ animationDelay: '0.7s' }} />
        <div className="absolute w-1 h-1 bg-white rounded-full bottom-[10%] left-[84%] opacity-50 animate-twinkle" style={{ animationDelay: '1.9s' }} />
        <div className="absolute w-1.5 h-1.5 bg-[#58A6FF] rounded-full bottom-[6%] left-[88%] opacity-70 animate-twinkle shadow-[0_0_8px_2px_rgba(88,166,255,0.6)]" style={{ animationDelay: '0.2s' }} />
        <div className="absolute w-1 h-1 bg-white rounded-full bottom-[12%] left-[92%] opacity-60 animate-twinkle" style={{ animationDelay: '1.1s' }} />
        
        {/* Scattered upper stars */}
        <div className="absolute w-1 h-1 bg-white rounded-full bottom-[35%] left-[25%] opacity-40 animate-twinkle" style={{ animationDelay: '0.8s' }} />
        <div className="absolute w-1 h-1 bg-[#58A6FF] rounded-full bottom-[40%] left-[45%] opacity-50 animate-twinkle" style={{ animationDelay: '1.6s' }} />
        <div className="absolute w-1 h-1 bg-white rounded-full bottom-[38%] left-[55%] opacity-40 animate-twinkle" style={{ animationDelay: '0.4s' }} />
        <div className="absolute w-1 h-1 bg-[#A371F7] rounded-full bottom-[42%] left-[70%] opacity-50 animate-twinkle" style={{ animationDelay: '1.3s' }} />
      </div>

      {/* Plus markers */}
      <Plus className="top-[25%] left-[15%]" delay={0} />
      <Plus className="top-[30%] right-[18%]" delay={0.5} />
      <Plus className="bottom-[35%] left-[20%]" delay={1} />
      <Plus className="top-[18%] right-[25%]" delay={1.5} />
      <Plus className="bottom-[45%] right-[15%]" delay={2} />

      {/* Floating code snippets with connector lines */}
      <FloatingCode 
        code="npx documate init" 
        className="top-[8%] left-[3%]" 
        connector="bottom-right"
        delay={0.2}
      />
      <FloatingCode 
        code="// your README wrote itself" 
        className="top-[8%] right-[3%]" 
        connector="bottom-left"
        delay={0.7}
      />
      <FloatingCode 
        code="docs.generate()" 
        className="bottom-[30%] left-[2%]" 
        connector="top-right"
        delay={1.2}
      />
      <FloatingCode 
        code="git push origin main ✓" 
        className="bottom-[25%] right-[2%]" 
        connector="top-left"
        delay={1.7}
      />

      {/* Content */}
      <div className="relative z-10 max-w-[800px] w-full px-4">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight mb-6 opacity-0 animate-slide-left delay-200">
          You hate writing READMEs.
          <br />
          <span className="text-[#58A6FF] relative inline-block">
            We know.
            <span className="absolute bottom-0 left-0 h-1 bg-[#58A6FF] rounded-full w-0 animate-expand-width" />
          </span>
        </h1>

        <p className="text-base sm:text-lg text-[#8B949E] max-w-[600px] mx-auto mb-8 sm:mb-12 leading-relaxed opacity-0 animate-slide-left delay-400">
          Drop a GitHub link. Watch the magic happen.
          <br />
          Your repo finally gets the docs it deserves.
        </p>

        {/* Input - stacked on mobile, inline on larger screens */}
        <div 
          className={`flex flex-col sm:flex-row items-stretch sm:items-center w-full max-w-[560px] mx-auto bg-[#161B22] border border-[#30363D] rounded-2xl p-2 gap-2 sm:gap-0 transition-all duration-300 opacity-0 animate-scale-in delay-600 ${
            isShaking ? 'animate-shake' : ''
          }`}
        >
          <div className="flex items-center flex-1 min-w-0">
            <span className="px-3 sm:px-4 text-[#6E7681]">
              <LinkIcon className="w-5 h-5" />
            </span>
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://github.com/user/repo"
              className="flex-1 min-w-0 bg-transparent border-none outline-none text-[#E6EDF3] font-mono text-sm sm:text-base placeholder:text-[#6E7681]"
              onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
            />
          </div>
          <button
            onClick={handleGenerate}
            className="flex items-center justify-center gap-2 px-5 sm:px-7 py-3 sm:py-3.5 bg-[#58A6FF] rounded-xl text-[#0D1117] font-semibold text-sm sm:text-[15px] transition-all duration-300 hover:translate-y-[-3px] hover:scale-[1.02] hover:shadow-[0_10px_40px_rgba(88,166,255,0.4)] active:translate-y-[-1px] active:scale-[0.98] group overflow-hidden relative flex-shrink-0"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-500" />
            Generate
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
}

function FloatingCode({ code, className, connector, delay = 0 }: { 
  code: string; 
  className: string; 
  connector: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  delay?: number;
}) {
  return (
    <div 
      className={`absolute hidden lg:block animate-float-bounce ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      {/* Code box */}
      <div className="font-mono text-xs text-[#6E7681] px-3.5 py-2 bg-[#161B22]/90 border border-dashed border-[#30363D] rounded-md backdrop-blur-sm whitespace-nowrap">
        {code}
      </div>
      
      {/* L-shaped connector - goes toward center */}
      {connector === 'bottom-right' && (
        <>
          <div className="absolute top-full right-4 w-px h-12 border-l border-dashed border-[#30363D]" />
          <div className="absolute top-[calc(100%+48px)] right-4 w-10 h-px border-t border-dashed border-[#30363D]" />
        </>
      )}
      {connector === 'bottom-left' && (
        <>
          <div className="absolute top-full left-4 w-px h-12 border-l border-dashed border-[#30363D]" />
          <div className="absolute top-[calc(100%+48px)] left-[-40px] w-10 h-px border-t border-dashed border-[#30363D]" />
        </>
      )}
      {connector === 'top-right' && (
        <>
          <div className="absolute bottom-full right-4 w-px h-12 border-l border-dashed border-[#30363D]" />
          <div className="absolute bottom-[calc(100%+48px)] right-4 w-10 h-px border-t border-dashed border-[#30363D]" />
        </>
      )}
      {connector === 'top-left' && (
        <>
          <div className="absolute bottom-full left-4 w-px h-12 border-l border-dashed border-[#30363D]" />
          <div className="absolute bottom-[calc(100%+48px)] left-[-40px] w-10 h-px border-t border-dashed border-[#30363D]" />
        </>
      )}
    </div>
  );
}

function Plus({ className, delay = 0 }: { className: string; delay?: number }) {
  return (
    <div 
      className={`absolute hidden lg:block text-[#30363D] text-lg font-light select-none animate-float-bounce ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      +
    </div>
  );
}