import { Bookmark, Check, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { formatPrice } from '../data/catalog';
import type { CurrencyCode, Product } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: Product | null;
  currency: CurrencyCode;
  isSaved: boolean;
  onClose: () => void;
  onAddToBag: (product: Product, size: string, tailoringNote: string) => void;
  onToggleSave: (productId: string) => void;
  onOpenBag: () => void;
}

export function ProductDetailModal({
  product,
  currency,
  isSaved,
  onClose,
  onAddToBag,
  onToggleSave,
  onOpenBag,
}: ProductDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [tailoringNote, setTailoringNote] = useState<string>('');
  const [justAdded, setJustAdded] = useState<boolean>(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[Math.min(2, product.sizes.length - 1)] || product.sizes[0]);
      setTailoringNote('');
      setJustAdded(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const handleAdd = () => {
    onAddToBag(product, selectedSize, tailoringNote.trim());
    setJustAdded(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 md:p-8 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-[1040px] bg-[#F8F7F4] border border-[#E3DFD7] shadow-2xl my-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product detail view"
          className="absolute top-4 right-4 z-10 w-11 h-11 flex items-center justify-center bg-white border border-[#E3DFD7] text-[#141414] hover:border-[#141414] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5C38]"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Column: Imagery & Provenance Specifications */}
          <div className="lg:col-span-6 bg-[#EFECE6] border-b lg:border-b-0 lg:border-r border-[#E3DFD7] flex flex-col justify-between">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <ResilientImage
                src={product.image}
                alt={`${product.brand} ${product.name}`}
                className={`w-full h-full object-cover ${
                  product.imageFocus === 'top' ? 'object-top' : 'object-center'
                }`}
                fallbackBrand={product.brand}
                fallbackTitle={product.name}
              />
            </div>

            <div className="p-6 md:p-8 bg-[#F8F7F4] border-t border-[#E3DFD7]">
              <p className="text-xs uppercase tracking-[0.16em] text-[#5C5852]">
                Atelier Specifications · {product.sku}
              </p>
              <dl className="mt-4 divide-y divide-[#E3DFD7]">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-2.5 flex items-baseline justify-between gap-4 text-xs"
                  >
                    <dt className="text-[#5C5852] shrink-0">{spec.label}</dt>
                    <dd className="text-[#141414] font-medium text-right">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right Column: Contiguous Purchase Module */}
          <div className="lg:col-span-6 p-6 md:p-10 flex flex-col justify-between bg-white">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#5C5852]">
                <span>{product.brand}</span>
                <span aria-hidden="true">·</span>
                <span>{product.origin}</span>
              </div>

              <h2
                id="pdp-title"
                className="mt-3 font-display text-3xl md:text-4xl font-normal text-[#141414] leading-tight text-balance"
              >
                {product.name}
              </h2>

              <div className="mt-4 flex items-baseline justify-between gap-4 pb-6 border-b border-[#E3DFD7]">
                <span className="text-2xl font-medium text-[#141414] tabular-nums">
                  {formatPrice(product.priceUsd, currency)}
                </span>
                <span className="text-xs tracking-[0.06em] uppercase text-[#7A5C38]">
                  {product.availability} · Ready for Dispatch
                </span>
              </div>

              <p className="mt-6 text-[15px] leading-relaxed text-[#5C5852]">
                {product.description}
              </p>

              {/* Size Selector */}
              <div className="mt-7">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs uppercase tracking-[0.12em] font-medium text-[#141414]">
                    Select Size
                  </span>
                  <span className="text-xs text-[#5C5852]">{product.sizeGuideLabel}</span>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const active = size === selectedSize;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => {
                          setSelectedSize(size);
                          setJustAdded(false);
                        }}
                        aria-pressed={active}
                        className={`px-4 py-2.5 min-h-[40px] min-w-[60px] text-xs font-medium tabular-nums border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5C38] ${
                          active
                            ? 'bg-[#141414] text-[#F8F7F4] border-[#141414]'
                            : 'bg-white text-[#141414] border-[#E3DFD7] hover:border-[#141414]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Bespoke Alteration Note */}
              <div className="mt-6">
                <label
                  htmlFor="pdp-tailoring-note"
                  className="block text-xs uppercase tracking-[0.12em] font-medium text-[#141414]"
                >
                  Complimentary Atelier Note (Optional)
                </label>
                <input
                  id="pdp-tailoring-note"
                  type="text"
                  value={tailoringNote}
                  onChange={(e) => setTailoringNote(e.target.value)}
                  placeholder="e.g., Sleeve finish, monogram initials, or gift wrapping"
                  className="mt-2 w-full px-3.5 py-2.5 min-h-[42px] bg-[#F8F7F4] border border-[#E3DFD7] text-sm text-[#141414] placeholder:text-[#5C5852]/70 focus:outline-none focus:border-[#141414]"
                />
              </div>
            </div>

            {/* Contiguous Actions */}
            <div className="mt-8 pt-6 border-t border-[#E3DFD7] space-y-3">
              <div className="flex items-stretch gap-3">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[46px] bg-[#141414] text-[#F8F7F4] text-xs font-medium tracking-[0.08em] uppercase hover:bg-[#2A2825] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5C38]"
                >
                  {justAdded ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <span>Add to Bag — {formatPrice(product.priceUsd, currency)}</span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onToggleSave(product.id)}
                  aria-pressed={isSaved}
                  aria-label={isSaved ? 'Remove from saved wardrobe' : 'Save to wardrobe'}
                  className={`px-4 min-h-[46px] border inline-flex items-center justify-center gap-2 text-xs font-medium uppercase tracking-[0.06em] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5C38] ${
                    isSaved
                      ? 'border-[#7A5C38] text-[#7A5C38] bg-[#F8F7F4]'
                      : 'border-[#E3DFD7] text-[#141414] hover:border-[#141414]'
                  }`}
                >
                  <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} aria-hidden="true" />
                  <span className="hidden sm:inline">{isSaved ? 'Saved' : 'Save'}</span>
                </button>
              </div>

              {justAdded && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenBag();
                  }}
                  className="w-full py-2.5 min-h-[40px] border border-[#141414] text-[#141414] text-xs font-medium tracking-[0.08em] uppercase hover:bg-[#F8F7F4] transition-colors cursor-pointer"
                >
                  View Shopping Bag &amp; Checkout
                </button>
              )}

              <p className="text-[11px] text-[#5C5852] text-center">
                Complimentary insured DHL Express or white-glove courier on orders above{' '}
                {formatPrice(2500, currency)}.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
