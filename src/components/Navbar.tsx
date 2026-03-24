"use client";

import Link from "next/link";
import { Star } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 py-4 bg-[#0D1117]/80 backdrop-blur-xl border-b border-[#21262D] animate-slide-down">
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="text-xl font-bold text-[#E6EDF3]">ZeroDocs</span>
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {["How It Works", "Features", "Live Tool"].map((item, i) => (
            <Link
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              className={`text-sm font-medium transition-colors relative group ${
                i === 2
                  ? "text-[#58A6FF]"
                  : "text-[#8B949E] hover:text-[#E6EDF3]"
              }`}
            >
              {item}
              <span
                className={`absolute -bottom-1 left-0 h-0.5 bg-[#58A6FF] transition-all duration-300 ${
                  i === 2 ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </Link>
          ))}
        </div>

        {/* Star Button */}
        <a
          href="https://github.com/zenweb3/zerodocs"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 bg-[#161B22] border border-dashed border-[#30363D] rounded-lg text-sm font-medium text-[#E6EDF3] transition-all duration-300 hover:border-[#58A6FF] hover:scale-105 group"
        >
          <Star className="w-4 h-4 transition-transform group-hover:scale-125 group-hover:text-yellow-400" />
          Star
        </a>
      </div>
    </nav>
  );
}
