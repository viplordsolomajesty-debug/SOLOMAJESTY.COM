import { ShoppingBag } from 'lucide-react';
import type { ProductCategory } from '../types/store';

interface HeaderProps {
  bagCount: number;
  onOpenBag: () => void;
  onSelectNavCategory: (category: ProductCategory | 'All') => void;
}

export function Header({ bagCount, onOpenBag, onSelectNavCategory }: HeaderProps) {
  const handleCategoryNav = (category: ProductCategory | 'All') => {
    onSelectNavCategory(category);
    const section = document.getElementById('collection');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-[#F8F7F4]/95 backdrop-blur-sm border-b border-[#E3DFD7]">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-semibold tracking-[0.12em] text-[#141414] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A5C38]"
        >
          SOLOMAJESTY
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-[13px] font-medium tracking-[0.04em] text-[#5C5852]"
        >
          <button
            type="button"
            onClick={() => handleCategoryNav('All')}
            className="hover:text-[#141414] hover:underline underline-offset-8 decoration-[#7A5C38] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A5C38]"
          >
            Collection
          </button>
          <button
            type="button"
            onClick={() => handleCategoryNav('Tailoring')}
            className="hover:text-[#141414] hover:underline underline-offset-8 decoration-[#7A5C38] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A5C38]"
          >
            Tailoring
          </button>
          <button
            type="button"
            onClick={() => handleCategoryNav('Outerwear')}
            className="hover:text-[#141414] hover:underline underline-offset-8 decoration-[#7A5C38] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A5C38]"
          >
            Outerwear
          </button>
          <button
            type="button"
            onClick={() => handleCategoryNav('Footwear')}
            className="hover:text-[#141414] hover:underline underline-offset-8 decoration-[#7A5C38] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A5C38]"
          >
            Footwear
          </button>
          <a
            href="#atelier"
            className="hover:text-[#141414] hover:underline underline-offset-8 decoration-[#7A5C38] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A5C38]"
          >
            Atelier
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Open shopping bag, ${bagCount} items`}
            className="inline-flex items-center gap-2.5 px-4 py-2 min-h-[40px] bg-[#141414] text-[#F8F7F4] text-xs font-medium tracking-[0.06em] uppercase hover:bg-[#2A2825] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5C38]"
          >
            <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="tabular-nums">Bag ({bagCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
}
