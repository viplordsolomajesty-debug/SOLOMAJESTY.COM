import { ArrowDownRight } from 'lucide-react';
import { HERO_CAMPAIGN_IMAGE } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onExploreCollection: () => void;
  onOpenAppointment: () => void;
}

export function Hero({ onExploreCollection, onOpenAppointment }: HeroProps) {
  return (
    <section
      id="top"
      className="border-b border-[#E3DFD7] bg-[#F8F7F4]"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-10 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2 lg:py-6">
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-[#5C5852]">
                Milan · London · Geneva
              </p>

              <h1
                className="mt-5 font-display font-normal text-[#141414] leading-[1.06] tracking-[-0.015em] text-balance"
                style={{ fontSize: 'clamp(2.5rem, 4.1vw, 3.85rem)' }}
              >
                Sovereign menswear from the world’s defining houses.
              </h1>

              <p className="mt-6 text-[15px] md:text-base leading-[1.65] text-[#5C5852] max-w-[46ch]">
                An online private archive of hand-basted Italian tailoring, virgin vicuña
                outerwear, Goodyear-welted Northampton footwear, and ultra-thin Swiss horology.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-[#E3DFD7] flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onExploreCollection}
                className="inline-flex items-center gap-3 px-6 py-3.5 min-h-[44px] bg-[#141414] text-[#F8F7F4] text-xs font-medium tracking-[0.08em] uppercase hover:bg-[#2A2825] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5C38]"
              >
                <span>Explore the Collection</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenAppointment}
                className="px-2 py-2 min-h-[40px] text-xs font-medium tracking-[0.06em] uppercase text-[#141414] hover:text-[#7A5C38] underline underline-offset-8 decoration-[#E3DFD7] hover:decoration-[#7A5C38] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A5C38]"
              >
                Private Fitting
              </button>
            </div>
          </div>

          {/* Right Campaign Frame */}
          <div className="lg:col-span-7 relative bg-[#EFECE6] border border-[#E3DFD7] overflow-hidden min-h-[320px] lg:min-h-[520px]">
            <ResilientImage
              src={HERO_CAMPAIGN_IMAGE}
              alt="Tailored charcoal cashmere double-breasted overcoat and ivory wool trousers in a sunlit Milanese palazzo"
              className="w-full h-full lg:h-full object-cover object-center"
              fallbackBrand="SOLOMAJESTY"
              fallbackTitle="Autumn / Winter Archive"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-6 md:p-8 flex items-end justify-between gap-4">
              <div className="text-[#F8F7F4]">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#E3DFD7]">
                  Featured Silhouette
                </p>
                <p className="mt-1 font-display text-xl md:text-2xl tracking-wide">
                  Brioni Palazzo Cashmere &amp; Flannel
                </p>
              </div>
              <span className="hidden sm:inline text-xs tracking-[0.1em] uppercase text-[#F8F7F4]/90 tabular-nums whitespace-nowrap shrink-0">
                Insured Global Dispatch
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
