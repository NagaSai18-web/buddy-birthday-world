import { useState } from 'react';
import { Cloud, Lock, Menu, Settings, X } from 'lucide-react';

export interface PageMeta {
  page: number;
  label: string;
}

const PAGES: PageMeta[] = [
  { page: 1, label: 'Welcome' },
  { page: 2, label: 'Intro' },
  { page: 3, label: 'Memories' },
  { page: 4, label: '6 Balloons' },
  { page: 5, label: 'Letter' },
  { page: 6, label: 'Treats' },
  { page: 7, label: 'Wish' },
  { page: 8, label: 'Fireworks' },
  { page: 9, label: 'Finale' },
];

interface NavbarProps {
  currentPage: number;
  maxUnlockedPage: number;
  onSelectPage: (page: number) => void;
  onOpenStudio: () => void;
  onOpenDrive: () => void;
}

export function Navbar({
  currentPage,
  maxUnlockedPage,
  onSelectPage,
  onOpenStudio,
  onOpenDrive,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handlePagePick = (page: number) => {
    if (page > maxUnlockedPage) return;
    setMobileMenuOpen(false);
    onSelectPage(page);
  };

  const progressPct = Math.round((currentPage / PAGES.length) * 100);

  return (
    <header className="shrink-0 z-40 bg-white/88 backdrop-blur-md border-b border-[#C8B6E2]/45 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4 sm:gap-6">
        {/* Zone 1: Brand Title */}
        <button
          type="button"
          onClick={() => handlePagePick(1)}
          className="font-handwritten text-2xl sm:text-3xl font-bold text-[#514267] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#514267] rounded-lg px-1"
        >
          Buddy&apos;s World 🐼
        </button>

        {/* Zone 2: Desktop Step Links */}
        <nav
          className="hidden lg:flex items-center gap-3 xl:gap-4 text-xs sm:text-sm font-medium text-[#514267]/80"
          aria-label="Birthday pages"
        >
          {PAGES.map((item) => {
            const isLocked = item.page > maxUnlockedPage;
            const isActive = item.page === currentPage;

            return (
              <button
                key={item.page}
                type="button"
                disabled={isLocked}
                onClick={() => handlePagePick(item.page)}
                className={`whitespace-nowrap shrink-0 py-1 px-1.5 inline-flex items-center gap-1 border-b-2 transition-colors ${
                  isActive
                    ? 'border-[#514267] text-[#514267] font-bold'
                    : isLocked
                    ? 'border-transparent text-[#514267]/35 cursor-not-allowed'
                    : 'border-transparent hover:border-[#B69DDA] hover:text-[#514267] cursor-pointer'
                }`}
              >
                <span>{item.label}</span>
                {isLocked && <Lock className="w-3 h-3" aria-hidden="true" />}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Page indicator + Customize + Mobile menu */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs font-bold text-[#514267]/80 tabular-nums px-2">
            {currentPage}/{PAGES.length}
          </span>

          <button
            type="button"
            onClick={onOpenDrive}
            aria-label="Open Google Drive sync"
            title="Import photos, songs, or save backup to Google Drive"
            className="min-h-[42px] min-w-[42px] px-3 rounded-xl bg-white border border-[#C8B6E2]/75 hover:bg-[#E9E1F5] text-[#514267] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Cloud className="w-4 h-4" />
            <span className="hidden sm:inline text-xs font-semibold whitespace-nowrap">
              Drive
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenStudio}
            aria-label="Open Kothi's customization studio"
            title="Customize photos, music, letter & memories"
            className="min-h-[42px] min-w-[42px] px-3 rounded-xl bg-[#E9E1F5]/75 hover:bg-[#C8B6E2]/55 text-[#514267] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Settings className="w-4 h-4" />
            <span className="hidden sm:inline text-xs font-semibold whitespace-nowrap">
              Customize
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close page menu' : 'Open page menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden min-h-[42px] min-w-[42px] rounded-xl bg-white border border-[#C8B6E2]/70 text-[#514267] flex items-center justify-center cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Multi-Page Progress Bar */}
      <div className="h-[3px] w-full bg-[#E9E1F5]" aria-hidden="true">
        <div
          className="h-full bg-gradient-to-r from-[#C8B6E2] via-[#B69DDA] to-[#514267] transition-[width] duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Compact Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile page navigation"
          className="lg:hidden absolute left-0 right-0 top-full bg-white/95 backdrop-blur-md border-b border-[#C8B6E2] px-4 py-3 grid grid-cols-2 gap-2 shadow-lg z-50"
        >
          {PAGES.map((item) => {
            const isLocked = item.page > maxUnlockedPage;
            const isActive = item.page === currentPage;

            return (
              <button
                key={item.page}
                type="button"
                disabled={isLocked}
                onClick={() => handlePagePick(item.page)}
                className={`min-h-[44px] px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold text-left flex items-center justify-between gap-2 whitespace-nowrap truncate ${
                  isActive
                    ? 'bg-[#514267] text-white'
                    : isLocked
                    ? 'bg-[#FAF7FD] text-[#514267]/40 cursor-not-allowed'
                    : 'bg-[#FAF7FD] hover:bg-[#E9E1F5] text-[#514267] cursor-pointer'
                }`}
              >
                <span className="truncate">
                  {item.page}. {item.label}
                </span>
                {isLocked && <Lock className="w-3.5 h-3.5 shrink-0" />}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
