import { Search, X } from 'lucide-react';
import { HERITAGE_HOUSES } from '../data/catalog';
import type { CurrencyCode, Product, ProductCategory } from '../types/store';
import { ProductCard } from './ProductCard';

export type CategoryFilter = ProductCategory | 'All' | 'Saved';
export type SortOption = 'curated' | 'price-desc' | 'price-asc';

interface CollectionSectionProps {
  products: Product[];
  activeCategory: CategoryFilter;
  activeHouse: string;
  searchQuery: string;
  sortBy: SortOption;
  currency: CurrencyCode;
  savedIds: string[];
  onCategoryChange: (category: CategoryFilter) => void;
  onHouseChange: (house: string) => void;
  onSearchChange: (query: string) => void;
  onSortChange: (sort: SortOption) => void;
  onCurrencyChange: (currency: CurrencyCode) => void;
  onResetFilters: () => void;
  onInspectProduct: (product: Product) => void;
  onQuickAddProduct: (product: Product) => void;
  onToggleSave: (productId: string) => void;
}

const CATEGORIES: { value: CategoryFilter; label: string }[] = [
  { value: 'All', label: 'All Pieces' },
  { value: 'Tailoring', label: 'Tailoring' },
  { value: 'Outerwear', label: 'Outerwear' },
  { value: 'Footwear', label: 'Footwear' },
  { value: 'Horology', label: 'Horology' },
  { value: 'Saved', label: 'Saved Wardrobe' },
];

export function CollectionSection({
  products,
  activeCategory,
  activeHouse,
  searchQuery,
  sortBy,
  currency,
  savedIds,
  onCategoryChange,
  onHouseChange,
  onSearchChange,
  onSortChange,
  onCurrencyChange,
  onResetFilters,
  onInspectProduct,
  onQuickAddProduct,
  onToggleSave,
}: CollectionSectionProps) {
  const hasActiveFilters =
    activeCategory !== 'All' || activeHouse !== 'All' || searchQuery.trim().length > 0;

  return (
    <section id="collection" className="bg-[#F8F7F4]">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-14 md:py-20">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E3DFD7]">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#5C5852]">
              Autumn / Winter Archive
            </p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-normal text-[#141414] text-balance">
              Curated Houses &amp; Signature Pieces
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-[#5C5852]">Currency</span>
            <div
              role="group"
              aria-label="Select display currency"
              className="inline-flex border border-[#E3DFD7] bg-white"
            >
              {(['USD', 'EUR', 'GBP'] as CurrencyCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onCurrencyChange(code)}
                  aria-pressed={currency === code}
                  className={`px-3 py-1.5 min-h-[36px] text-xs font-medium tabular-nums transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    currency === code
                      ? 'bg-[#141414] text-[#F8F7F4]'
                      : 'text-[#5C5852] hover:text-[#141414]'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Category Tabs + Search + House Filter Toolbar */}
        <div className="py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#E3DFD7]">
          {/* Category Segmented Tabs */}
          <div
            role="tablist"
            aria-label="Filter collection by category"
            className="flex flex-wrap items-center gap-1.5"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.value;
              const label =
                cat.value === 'Saved' ? `${cat.label} (${savedIds.length})` : cat.label;
              return (
                <button
                  key={cat.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(cat.value)}
                  className={`px-3.5 py-2 min-h-[40px] text-xs font-medium tracking-[0.04em] transition-colors whitespace-nowrap shrink-0 cursor-pointer border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5C38] ${
                    active
                      ? 'bg-[#141414] text-[#F8F7F4] border-[#141414]'
                      : 'bg-white text-[#5C5852] border-[#E3DFD7] hover:text-[#141414] hover:border-[#C9C3B8]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Search, House Dropdown, Sort */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:flex-initial sm:w-56">
              <Search
                className="w-3.5 h-3.5 text-[#5C5852] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search house or fabric"
                aria-label="Search garments, houses, or fabrics"
                className="w-full pl-9 pr-8 py-2 min-h-[40px] bg-white border border-[#E3DFD7] text-xs text-[#141414] placeholder:text-[#5C5852] focus:outline-none focus:border-[#141414]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5C5852] hover:text-[#141414] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <select
              aria-label="Filter by partner house"
              value={activeHouse}
              onChange={(e) => onHouseChange(e.target.value)}
              className="px-3 py-2 min-h-[40px] bg-white border border-[#E3DFD7] text-xs text-[#141414] focus:outline-none focus:border-[#141414] cursor-pointer"
            >
              <option value="All">All Houses</option>
              {HERITAGE_HOUSES.map((house) => (
                <option key={house.name} value={house.name}>
                  {house.name}
                </option>
              ))}
            </select>

            <select
              aria-label="Sort collection"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="px-3 py-2 min-h-[40px] bg-white border border-[#E3DFD7] text-xs text-[#141414] focus:outline-none focus:border-[#141414] cursor-pointer"
            >
              <option value="curated">Sort: Curated</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="price-asc">Price: Low to High</option>
            </select>
          </div>
        </div>

        {/* Active Filter Context Summary */}
        <div className="pt-5 pb-6 flex items-center justify-between gap-4 text-xs text-[#5C5852]">
          <span className="tabular-nums">
            Showing {products.length} {products.length === 1 ? 'piece' : 'pieces'}
            {activeHouse !== 'All' ? ` from ${activeHouse}` : ''}
          </span>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="text-xs font-medium text-[#141414] underline underline-offset-4 decoration-[#7A5C38] hover:text-[#7A5C38] cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* 3-Column Product Grid or Clean Empty State */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                currency={currency}
                isSaved={savedIds.includes(product.id)}
                onInspect={onInspectProduct}
                onQuickAdd={onQuickAddProduct}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>
        ) : (
          <div className="py-16 px-6 bg-white border border-[#E3DFD7] text-center">
            <p className="font-display text-2xl text-[#141414]">
              No matching pieces in this selection
            </p>
            <p className="mt-2 text-sm text-[#5C5852] max-w-md mx-auto">
              {activeCategory === 'Saved'
                ? 'Bookmark pieces across the archive to assemble your private wardrobe.'
                : 'Adjust your house filter or search terms to explore the full collection.'}
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-6 px-6 py-3 min-h-[44px] bg-[#141414] text-[#F8F7F4] text-xs font-medium tracking-[0.08em] uppercase hover:bg-[#2A2825] transition-colors cursor-pointer"
            >
              View All Pieces
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
