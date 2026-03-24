'use client';

import { useEffect, useRef, useState } from 'react';
import { Link, Layers, Download } from 'lucide-react';

const steps = [
  {
    icon: Link,
    title: 'Paste your GitHub repo URL',
    description: 'Simply drop the link to your public or private repository. We handle the authentication safely.',
  },
  {
    icon: Layers,
    title: 'AI analyzes your codebase structure',
    description: "Our models scan your directories, dependencies, and logic to understand exactly what you've built.",
  },
  {
    icon: Download,
    title: 'Copy or download your README',
    description: 'Review the generated Markdown, make edits in our live editor, and export directly to your project.',
  },
];

export default function HowItWorks() {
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
    <section id="how-it-works" className="py-24 px-6" ref={sectionRef}>
      <div className="max-w-[1200px] mx-auto">
        <div className="relative inline-block mb-4 pl-6">
          <span className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-[#58A6FF] rounded-full animate-status-pulse" />
          <span className="text-xs font-semibold uppercase tracking-widest text-[#58A6FF]">
            How It Works
          </span>
        </div>
        
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-16">
          Three steps to professional grade
          <br />
          repository documentation.
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className={`group relative bg-[#161B22] border border-dashed border-[#30363D] rounded-2xl p-8 transition-all duration-500 hover:border-[#58A6FF] hover:translate-y-[-6px] hover:shadow-[0_20px_40px_rgba(0,0,0,0.2)] overflow-hidden cursor-default ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="w-11 h-11 bg-[#58A6FF]/10 border border-dashed border-[#30363D] rounded-xl flex items-center justify-center mb-5 text-[#58A6FF] transition-all duration-300 group-hover:rotate-[-5deg] group-hover:scale-110 group-hover:bg-[#58A6FF]/20">
                <step.icon className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold mb-3 text-[#E6EDF3]">{step.title}</h3>
              <p className="text-[#8B949E] text-[15px] leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}