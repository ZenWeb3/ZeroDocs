'use client';

import { useEffect, useRef, useState } from 'react';
import { Code, Folder, Download, FileText } from 'lucide-react';

export default function Features() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="features" className="py-24 px-6" ref={sectionRef}>
      <div className="max-w-[1200px] mx-auto">
        <div className="relative inline-block mb-4 pl-6">
          <span className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-[#58A6FF] rounded-full animate-status-pulse" />
          <span className="text-xs font-semibold uppercase tracking-widest text-[#58A6FF]">
            Capabilities
          </span>
        </div>
        
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-12">
          Built different.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Large card - Framework Detection */}
          <BentoCard className="md:col-span-2" delay={0} isVisible={isVisible}>
            <div className="w-11 h-11 bg-[#58A6FF]/10 border border-dashed border-[#30363D] rounded-xl flex items-center justify-center mb-5 text-[#58A6FF] transition-all duration-300 group-hover:rotate-[-5deg] group-hover:scale-110 group-hover:bg-[#58A6FF]/20">
              <Code className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Knows your stack</h3>
            <p className="text-[#8B949E] text-sm mb-4">Detects frameworks automatically. Tailors docs to match.</p>
            <div className="flex flex-wrap gap-2">
              {['Next.js', 'Django', 'Rust', 'Go', 'Flask', '+50 more'].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 bg-[#0D1117] border border-dashed border-[#30363D] rounded-md text-xs font-mono text-[#6E7681] transition-all hover:border-[#58A6FF] hover:text-[#58A6FF] hover:translate-y-[-2px]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </BentoCard>

          {/* Tall card - Folder Structure */}
          <BentoCard className="md:row-span-2" delay={1} isVisible={isVisible}>
            <div className="w-11 h-11 bg-[#58A6FF]/10 border border-dashed border-[#30363D] rounded-xl flex items-center justify-center mb-5 text-[#58A6FF] transition-all duration-300 group-hover:rotate-[-5deg] group-hover:scale-110 group-hover:bg-[#58A6FF]/20">
              <Folder className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Maps your codebase</h3>
            <p className="text-[#8B949E] text-sm mb-4">Visual folder structure so users don&apos;t get lost.</p>
            <div className="font-mono text-sm space-y-1.5">
              <TreeItem icon="folder" name="src/" />
              <TreeItem icon="file" name="index.ts" indent />
              <TreeItem icon="folder" name="components/" indent />
              <TreeItem icon="folder" name="utils/" indent />
              <TreeItem icon="file" name="package.json" />
              <TreeItem icon="file" name="README.md ✓" highlight />
            </div>
          </BentoCard>

          {/* Small card - Free */}
          <BentoCard delay={2} isVisible={isVisible}>
            <span className="text-5xl font-bold text-[#3FB950] mb-2 block transition-transform group-hover:scale-105">$0</span>
            <h3 className="text-lg font-semibold mb-2">Forever free</h3>
            <p className="text-[#8B949E] text-sm">No credit card. No tiers. No BS.</p>
          </BentoCard>

          {/* Small card - Speed */}
          <BentoCard delay={3} isVisible={isVisible}>
            <span className="text-5xl font-bold text-[#58A6FF] mb-2 block transition-transform group-hover:scale-105">&lt;2s</span>
            <h3 className="text-lg font-semibold mb-2">Stupid fast</h3>
            <p className="text-[#8B949E] text-sm">Docs generated before you blink.</p>
          </BentoCard>

          {/* Small card - Export */}
          <BentoCard delay={4} isVisible={isVisible}>
            <div className="w-11 h-11 bg-[#58A6FF]/10 border border-dashed border-[#30363D] rounded-xl flex items-center justify-center mb-5 text-[#58A6FF] transition-all duration-300 group-hover:rotate-[-5deg] group-hover:scale-110 group-hover:bg-[#58A6FF]/20">
              <Download className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold mb-2">One-click export</h3>
            <p className="text-[#8B949E] text-sm">Copy or download. Commit and ship.</p>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}

function BentoCard({ children, className = '', delay = 0, isVisible = false }: { children: React.ReactNode; className?: string; delay?: number; isVisible?: boolean }) {
  return (
    <div
      className={`group relative bg-[#161B22] border border-dashed border-[#30363D] rounded-2xl p-7 transition-all duration-500 hover:border-[#58A6FF] hover:translate-y-[-6px] hover:shadow-[0_20px_40px_rgba(0,0,0,0.2)] overflow-hidden ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      } ${className}`}
      style={{ transitionDelay: `${delay * 100}ms` }}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}

function TreeItem({ icon, name, indent = false, highlight = false }: { icon: 'folder' | 'file'; name: string; indent?: boolean; highlight?: boolean }) {
  return (
    <div 
      className={`flex items-center gap-2 transition-all hover:translate-x-1 ${
        highlight ? 'text-[#3FB950]' : icon === 'folder' ? 'text-[#58A6FF]' : 'text-[#8B949E]'
      }`}
    >
      {indent && <span className="w-5" />}
      {icon === 'folder' ? (
        <Folder className="w-3.5 h-3.5 fill-current" />
      ) : (
        <FileText className="w-3.5 h-3.5" />
      )}
      {name}
    </div>
  );
}