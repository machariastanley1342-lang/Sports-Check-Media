import {useState} from 'react';
import {Menu, Search, X} from 'lucide-react';
import {NavSection} from '../types/sports';

interface HeaderProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  onOpenSearch: () => void;
  savedCount: number;
}

const NAV_ITEMS: {id: NavSection; label: string}[] = [
  {id: 'scores', label: 'Scores'},
  {id: 'highlights', label: 'Highlights'},
  {id: 'stories', label: 'Stories'},
  {id: 'standings', label: 'Standings'},
  {id: 'saved', label: 'Saved'},
];

export function Header({
  activeSection,
  onNavigate,
  onOpenSearch,
  savedCount,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelect = (id: NavSection) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E4E7EC]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('scores');
          }}
          className="font-display text-[28px] leading-none font-bold tracking-tight text-[#111318] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1121F] focus-visible:ring-offset-2"
        >
          Sports Check
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4B5262]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            const labelText =
              item.id === 'saved' && savedCount > 0
                ? `${item.label} (${savedCount})`
                : item.label;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1121F] focus-visible:ring-offset-2 ${
                  isActive
                    ? 'text-[#111318] font-semibold'
                    : 'text-[#4B5262] hover:text-[#111318]'
                }`}
              >
                {labelText}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#C1121F]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#111318] hover:bg-[#C1121F] transition-colors whitespace-nowrap shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1121F] focus-visible:ring-offset-2"
          >
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Search</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#111318] hover:bg-[#F4F5F7] rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1121F]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation sheet */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile"
          className="md:hidden border-t border-[#E4E7EC] bg-white px-4 py-3 flex flex-col divide-y divide-[#F0F2F5]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            const labelText =
              item.id === 'saved' && savedCount > 0
                ? `${item.label} (${savedCount})`
                : item.label;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`py-3 text-left text-sm font-medium flex items-center justify-between ${
                  isActive ? 'text-[#C1121F] font-semibold' : 'text-[#111318]'
                }`}
              >
                <span>{labelText}</span>
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
