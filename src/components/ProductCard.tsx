import { Bookmark } from 'lucide-react';
import { formatPrice } from '../data/catalog';
import type { CurrencyCode, Product } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  currency: CurrencyCode;
  isSaved: boolean;
  onInspect: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onToggleSave: (productId: string) => void;
}

export function ProductCard({
  product,
  currency,
  isSaved,
  onInspect,
  onQuickAdd,
  onToggleSave,
}: ProductCardProps) {
  return (
    <article className="group flex flex-col bg-white border border-[#E3DFD7] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#C9C3B8]">
      {/* Uniform 4:3 Media Frame */}
      <button
        type="button"
        onClick={() => onInspect(product)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFECE6] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#7A5C38]"
        aria-label={`Inspect ${product.brand} ${product.name}`}
      >
        <ResilientImage
          src={product.image}
          alt={`${product.brand} ${product.name}`}
          className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02] ${
            product.imageFocus === 'top' ? 'object-top' : 'object-center'
          }`}
          fallbackBrand={product.brand}
          fallbackTitle={product.name}
        />
      </button>

      {/* Card Body: Identical Field Order */}
      <div className="p-6 flex flex-col flex-1 justify-between gap-5">
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs uppercase tracking-[0.14em] text-[#5C5852]">
              {product.brand}
            </span>
            {product.availability === 'Limited Allocation' && (
              <span className="text-[11px] tracking-[0.06em] uppercase text-[#7A5C38] whitespace-nowrap shrink-0">
                Limited Allocation
              </span>
            )}
          </div>

          <h3 className="mt-2 text-base font-semibold leading-snug text-[#141414]">
            <button
              type="button"
              onClick={() => onInspect(product)}
              className="text-left hover:text-[#7A5C38] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5C38]"
            >
              {product.name}
            </button>
          </h3>

          <p className="mt-2 text-xs text-[#5C5852] truncate">
            {product.shortMaterial}
          </p>
        </div>

        <div className="pt-4 border-t border-[#EFECE6] flex items-center justify-between gap-4">
          <span className="text-[15px] font-medium text-[#141414] tabular-nums">
            {formatPrice(product.priceUsd, currency)}
          </span>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSave(product.id)}
              aria-label={isSaved ? `Remove ${product.name} from saved wardrobe` : `Save ${product.name} to wardrobe`}
              aria-pressed={isSaved}
              className={`inline-flex items-center justify-center w-10 h-10 border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5C38] ${
                isSaved
                  ? 'border-[#7A5C38] text-[#7A5C38] bg-[#F8F7F4]'
                  : 'border-[#E3DFD7] text-[#5C5852] hover:border-[#141414] hover:text-[#141414]'
              }`}
            >
              <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onQuickAdd(product)}
              className="px-4 py-2 min-h-[40px] bg-[#141414] text-[#F8F7F4] text-xs font-medium tracking-[0.06em] uppercase hover:bg-[#2A2825] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5C38]"
            >
              Add to Bag
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
