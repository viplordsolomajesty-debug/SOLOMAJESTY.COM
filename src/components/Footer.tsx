import type { CurrencyCode, ProductCategory } from '../types/store';

interface FooterProps {
  currency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
  onSelectCategory: (category: ProductCategory | 'All') => void;
  onOpenBag: () => void;
  onOpenAppointment: () => void;
}

export function Footer({
  currency,
  onCurrencyChange,
  onSelectCategory,
  onOpenBag,
  onOpenAppointment,
}: FooterProps) {
  const jumpToCollection = (category: ProductCategory | 'All') => {
    onSelectCategory(category);
    const el = document.getElementById('collection');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#E3DFD7] bg-[#F8F7F4]">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#E3DFD7]">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-semibold tracking-[0.12em] text-[#141414]">
              SOLOMAJESTY.COM
            </p>
            <p className="mt-3 text-sm text-[#5C5852] max-w-sm leading-relaxed">
              Ultra-luxury men’s fashion and heritage houses online. Direct provenance, master
              tailoring, and insured white-glove delivery worldwide.
            </p>
          </div>

          <div className="md:col-span-2 space-y-2.5 text-xs">
            <p className="uppercase tracking-[0.14em] text-[#5C5852] mb-3">Departments</p>
            {(['All', 'Tailoring', 'Outerwear', 'Footwear', 'Horology'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => jumpToCollection(cat)}
                className="block text-[#141414] hover:text-[#7A5C38] transition-colors cursor-pointer"
              >
                {cat === 'All' ? 'All Pieces' : cat}
              </button>
            ))}
          </div>

          <div className="md:col-span-3 space-y-2.5 text-xs">
            <p className="uppercase tracking-[0.14em] text-[#5C5852] mb-3">Client Care</p>
            <button
              type="button"
              onClick={onOpenAppointment}
              className="block text-[#141414] hover:text-[#7A5C38] transition-colors cursor-pointer"
            >
              Private Fitting Consultation
            </button>
            <button
              type="button"
              onClick={onOpenBag}
              className="block text-[#141414] hover:text-[#7A5C38] transition-colors cursor-pointer"
            >
              Shopping Bag &amp; Dispatch
            </button>
            <div className="pt-2 flex items-center gap-2">
              <span className="text-[#5C5852]">Currency:</span>
              {(['USD', 'EUR', 'GBP'] as CurrencyCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onCurrencyChange(code)}
                  className={`tabular-nums cursor-pointer ${
                    currency === code
                      ? 'font-semibold text-[#141414] underline underline-offset-4 decoration-[#7A5C38]'
                      : 'text-[#5C5852] hover:text-[#141414]'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-2 space-y-2 text-xs text-[#5C5852]">
            <p className="uppercase tracking-[0.14em] mb-3">Salons</p>
            <p className="text-[#141414]">Via Gesù 14, Milan</p>
            <p className="text-[#141414]">Mount Street, London</p>
            <p className="text-[#141414]">Madison Ave, New York</p>
            <p className="text-[#141414]">DIFC Gate Village, Dubai</p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#5C5852]">
          <p>© 2026 SOLOMAJESTY.COM. All rights reserved.</p>
          <p>Complimentary Insured Express Delivery on Qualifying Orders</p>
        </div>
      </div>
    </footer>
  );
}
