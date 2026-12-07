import { ArrowUpRight } from 'lucide-react';
import { HERITAGE_HOUSES } from '../data/catalog';

interface AtelierSectionProps {
  activeHouse: string;
  onSelectHouse: (houseName: string) => void;
  onOpenAppointment: () => void;
}

export function AtelierSection({
  activeHouse,
  onSelectHouse,
  onOpenAppointment,
}: AtelierSectionProps) {
  const handleHouseClick = (name: string) => {
    onSelectHouse(name);
    const collectionEl = document.getElementById('collection');
    if (collectionEl) {
      collectionEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="atelier" className="border-t border-[#E3DFD7] bg-white">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Editorial Craftsmanship Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#5C5852]">
                The Solomajesty Standard
              </p>
              <h2 className="mt-4 font-display text-3xl md:text-4xl font-normal text-[#141414] leading-tight text-balance">
                Direct mill provenance and private salon tailoring.
              </h2>
              <p className="mt-5 text-[15px] leading-[1.7] text-[#5C5852]">
                Every garment and timepiece hosted on SOLOMAJESTY.COM is sourced directly from the
                founding ateliers in Quarona, Rome, Solomeo, Northampton, and Geneva. Each shipment
                passes master-tailor inspection, includes complimentary sleeve or trouser finishing,
                and travels via armored or white-glove courier.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E3DFD7] flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onOpenAppointment}
                className="px-6 py-3.5 min-h-[44px] bg-[#141414] text-[#F8F7F4] text-xs font-medium tracking-[0.08em] uppercase hover:bg-[#2A2825] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5C38]"
              >
                Book Private Consultation
              </button>
              <span className="text-xs text-[#5C5852]">
                Milan · London · New York · Virtual
              </span>
            </div>
          </div>

          {/* Clickable Heritage Houses Directory */}
          <div className="lg:col-span-7">
            <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#E3DFD7]">
              <h3 className="text-xs uppercase tracking-[0.16em] text-[#5C5852]">
                Partner Maisons &amp; Provenance
              </h3>
              <span className="text-xs text-[#5C5852]">Select a house to filter collection</span>
            </div>

            <div className="divide-y divide-[#E3DFD7]">
              {HERITAGE_HOUSES.map((house) => {
                const isSelected = activeHouse === house.name;
                return (
                  <button
                    key={house.name}
                    type="button"
                    onClick={() => handleHouseClick(house.name)}
                    className={`w-full py-4 px-3 -mx-3 flex items-center justify-between gap-6 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5C38] ${
                      isSelected ? 'bg-[#F8F7F4]' : 'hover:bg-[#F8F7F4]/70'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-3">
                        <span className="font-display text-2xl text-[#141414]">{house.name}</span>
                        <span className="text-xs text-[#5C5852] tabular-nums">
                          {house.city} · {house.founded}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#5C5852] truncate">{house.specialty}</p>
                    </div>

                    <ArrowUpRight
                      className={`w-4 h-4 shrink-0 transition-colors ${
                        isSelected ? 'text-[#7A5C38]' : 'text-[#5C5852]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
