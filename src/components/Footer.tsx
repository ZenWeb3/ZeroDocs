import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-[#21262D]">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="text-sm text-[#6E7681]">
          Built for LevelNext Hackathon 2026
        </span>

        <div className="flex items-center gap-6">
          <Link 
            href="https://github.com/zenweb3/zerodocs" 
            target="_blank"
            className="text-sm text-[#8B949E] hover:text-[#E6EDF3] transition-colors"
          >
            GitHub
          </Link>
          
          <div className="flex items-center gap-2 text-sm text-[#3FB950]">
            <span className="w-2 h-2 bg-[#3FB950] rounded-full animate-status-pulse" />
            Status: Live
          </div>
        </div>
      </div>
    </footer>
  );
}
