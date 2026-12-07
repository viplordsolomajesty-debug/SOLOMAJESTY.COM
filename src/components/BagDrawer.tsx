import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  FREE_COURIER_THRESHOLD_USD,
  STANDARD_INSURED_COURIER_USD,
  formatPrice,
} from '../data/catalog';
import type { CartItem, CurrencyCode, OrderReceipt, PaymentMethod } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface BagDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  currency: CurrencyCode;
  onClose: () => void;
  onUpdateQuantity: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearBag: () => void;
}

type DrawerStep = 'bag' | 'checkout' | 'confirmed';

export function BagDrawer({
  isOpen,
  items,
  currency,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
}: BagDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [cityPostal, setCityPostal] = useState('');
  const [country, setCountry] = useState('United States');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [formError, setFormError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && items.length > 0 && step === 'confirmed') {
      setStep('bag');
      setReceipt(null);
    }
  }, [isOpen, items.length, step]);

  if (!isOpen) return null;

  const subtotalUsd = items.reduce(
    (sum, item) => sum + item.product.priceUsd * item.quantity,
    0
  );
  const qualifiesFreeCourier = subtotalUsd >= FREE_COURIER_THRESHOLD_USD || subtotalUsd === 0;
  const shippingUsd = qualifiesFreeCourier ? 0 : STANDARD_INSURED_COURIER_USD;
  const totalUsd = subtotalUsd + shippingUsd;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !customerName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !address.trim() ||
      !cityPostal.trim() ||
      !country.trim()
    ) {
      setFormError('Please complete all required delivery and client contact fields.');
      return;
    }

    setFormError(null);
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const confirmedReceipt: OrderReceipt = {
      orderNumber: `SM-2026-${randomNum}`,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      customerName: customerName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      address: address.trim(),
      cityPostal: cityPostal.trim(),
      country: country.trim(),
      paymentMethod,
      currency,
      subtotalUsd,
      shippingUsd,
      totalUsd,
      items: [...items],
    };

    setReceipt(confirmedReceipt);
    onClearBag();
    setStep('confirmed');
  };

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('bag');
      setReceipt(null);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag and Private Checkout"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <aside className="w-full max-w-[500px] h-full bg-[#F8F7F4] border-l border-[#E3DFD7] flex flex-col justify-between overflow-hidden shadow-2xl">
        {/* Drawer Header */}
        <div className="px-6 py-5 bg-white border-b border-[#E3DFD7] flex items-center justify-between gap-4 shrink-0">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#5C5852]">
              Solomajesty Client Bag
            </p>
            <h2 className="font-display text-2xl font-normal text-[#141414]">
              {step === 'bag' && `Selected Pieces (${items.reduce((a, b) => a + b.quantity, 0)})`}
              {step === 'checkout' && 'Private Dispatch Checkout'}
              {step === 'confirmed' && 'Order Confirmation'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping bag"
            className="w-11 h-11 flex items-center justify-center border border-[#E3DFD7] text-[#141414] hover:border-[#141414] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5C38]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {step === 'bag' && (
            <>
              {items.length === 0 ? (
                <div className="py-16 text-center">
                  <p className="font-display text-2xl text-[#141414]">Your client bag is empty</p>
                  <p className="mt-2 text-sm text-[#5C5852] max-w-xs mx-auto">
                    Explore curated outerwear, tailoring, footwear, and horology to begin your
                    selection.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-6 px-6 py-3 min-h-[44px] bg-[#141414] text-[#F8F7F4] text-xs font-medium tracking-[0.08em] uppercase hover:bg-[#2A2825] transition-colors cursor-pointer"
                  >
                    Return to Collection
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="px-4 py-3 bg-white border border-[#E3DFD7] text-xs text-[#5C5852]">
                    {qualifiesFreeCourier ? (
                      <span className="text-[#141414] font-medium">
                        Complimentary Global Insured Courier Unlocked
                      </span>
                    ) : (
                      <span>
                        Add{' '}
                        <strong className="text-[#141414] tabular-nums">
                          {formatPrice(FREE_COURIER_THRESHOLD_USD - subtotalUsd, currency)}
                        </strong>{' '}
                        more for complimentary insured express courier.
                      </span>
                    )}
                  </div>

                  <ul className="divide-y divide-[#E3DFD7] border-t border-b border-[#E3DFD7] bg-white">
                    {items.map((item) => (
                      <li key={item.cartKey} className="p-4 flex gap-4">
                        <div className="w-24 aspect-[4/3] bg-[#EFECE6] border border-[#E3DFD7] shrink-0 overflow-hidden">
                          <ResilientImage
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                            fallbackBrand={item.product.brand}
                            fallbackTitle={item.product.name}
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-[11px] uppercase tracking-[0.12em] text-[#5C5852]">
                                {item.product.brand}
                              </p>
                              <p className="text-sm font-medium text-[#141414] leading-snug">
                                {item.product.name}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.cartKey)}
                              aria-label={`Remove ${item.product.name}`}
                              className="p-1.5 text-[#5C5852] hover:text-[#141414] cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" aria-hidden="true" />
                            </button>
                          </div>

                          <p className="mt-1 text-xs text-[#5C5852] tabular-nums">
                            Size: {item.size}
                            {item.tailoringNote ? ` · Note: ${item.tailoringNote}` : ''}
                          </p>

                          <div className="mt-3 flex items-center justify-between gap-3">
                            <div className="inline-flex items-center border border-[#E3DFD7]">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.cartKey, -1)}
                                aria-label="Decrease quantity"
                                className="w-8 h-8 flex items-center justify-center text-[#141414] hover:bg-[#F8F7F4] cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                              <span className="px-3 text-xs font-medium tabular-nums text-[#141414]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.cartKey, 1)}
                                aria-label="Increase quantity"
                                className="w-8 h-8 flex items-center justify-center text-[#141414] hover:bg-[#F8F7F4] cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                            </div>

                            <span className="text-sm font-medium text-[#141414] tabular-nums">
                              {formatPrice(item.product.priceUsd * item.quantity, currency)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}

          {step === 'checkout' && (
            <form id="private-checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
              {formError && (
                <div
                  role="alert"
                  className="p-3.5 bg-white border border-[#9E2A2B] text-xs text-[#9E2A2B]"
                >
                  {formError}
                </div>
              )}

              <div>
                <label htmlFor="chk-name" className="block text-xs font-medium text-[#141414]">
                  Client Full Name *
                </label>
                <input
                  id="chk-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Alessandro Conti"
                  className="mt-1.5 w-full px-3.5 py-2.5 min-h-[42px] bg-white border border-[#E3DFD7] text-sm text-[#141414] focus:outline-none focus:border-[#141414]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="chk-email" className="block text-xs font-medium text-[#141414]">
                    Email Address *
                  </label>
                  <input
                    id="chk-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="client@domain.com"
                    className="mt-1.5 w-full px-3.5 py-2.5 min-h-[42px] bg-white border border-[#E3DFD7] text-sm text-[#141414] focus:outline-none focus:border-[#141414]"
                  />
                </div>
                <div>
                  <label htmlFor="chk-phone" className="block text-xs font-medium text-[#141414]">
                    Direct Phone *
                  </label>
                  <input
                    id="chk-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (212) 555-0194"
                    className="mt-1.5 w-full px-3.5 py-2.5 min-h-[42px] bg-white border border-[#E3DFD7] text-sm text-[#141414] focus:outline-none focus:border-[#141414]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="chk-address" className="block text-xs font-medium text-[#141414]">
                  Delivery Street Address *
                </label>
                <input
                  id="chk-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="740 Park Avenue, Suite 12B"
                  className="mt-1.5 w-full px-3.5 py-2.5 min-h-[42px] bg-white border border-[#E3DFD7] text-sm text-[#141414] focus:outline-none focus:border-[#141414]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="chk-city" className="block text-xs font-medium text-[#141414]">
                    City &amp; Postal Code *
                  </label>
                  <input
                    id="chk-city"
                    type="text"
                    required
                    value={cityPostal}
                    onChange={(e) => setCityPostal(e.target.value)}
                    placeholder="New York, 10021"
                    className="mt-1.5 w-full px-3.5 py-2.5 min-h-[42px] bg-white border border-[#E3DFD7] text-sm text-[#141414] focus:outline-none focus:border-[#141414]"
                  />
                </div>
                <div>
                  <label htmlFor="chk-country" className="block text-xs font-medium text-[#141414]">
                    Country *
                  </label>
                  <input
                    id="chk-country"
                    type="text"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="mt-1.5 w-full px-3.5 py-2.5 min-h-[42px] bg-white border border-[#E3DFD7] text-sm text-[#141414] focus:outline-none focus:border-[#141414]"
                  />
                </div>
              </div>

              <fieldset className="pt-2">
                <legend className="text-xs font-medium text-[#141414] mb-2">
                  Settlement Method
                </legend>
                <div className="space-y-2">
                  {[
                    {
                      id: 'card' as const,
                      label: 'Private Card / American Express Centurion',
                      desc: 'Immediate encrypted authorization upon dispatch.',
                    },
                    {
                      id: 'wire' as const,
                      label: 'Private Bank Wire (SWIFT / SEPA)',
                      desc: 'Pieces held 48 hours pending Geneva treasury confirmation.',
                    },
                    {
                      id: 'cod' as const,
                      label: 'Insured White-Glove Cash on Delivery',
                      desc: 'Available in Milan, London, Paris, Dubai & New York.',
                    },
                  ].map((opt) => (
                    <label
                      key={opt.id}
                      className={`flex items-start gap-3 p-3 border cursor-pointer transition-colors ${
                        paymentMethod === opt.id
                          ? 'bg-white border-[#141414]'
                          : 'bg-white/60 border-[#E3DFD7] hover:border-[#C9C3B8]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={paymentMethod === opt.id}
                        onChange={() => setPaymentMethod(opt.id)}
                        className="mt-0.5 accent-[#141414]"
                      />
                      <div>
                        <span className="block text-xs font-medium text-[#141414]">
                          {opt.label}
                        </span>
                        <span className="block text-[11px] text-[#5C5852] mt-0.5">
                          {opt.desc}
                        </span>
                      </div>
                    </label>
                  ))}
                </div>
              </fieldset>
            </form>
          )}

          {step === 'confirmed' && receipt && (
            <div className="bg-white border border-[#E3DFD7] p-6 space-y-5">
              <div className="flex items-start gap-3 pb-5 border-b border-[#E3DFD7]">
                <CheckCircle2
                  className="w-6 h-6 text-[#141414] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#7A5C38]">
                    Confirmed · {receipt.createdAt}
                  </p>
                  <h3 className="mt-1 font-display text-2xl text-[#141414]">
                    Order #{receipt.orderNumber} Confirmed — Preparing White-Glove Dispatch
                  </h3>
                </div>
              </div>

              <div className="text-xs text-[#5C5852] space-y-1">
                <p className="text-[#141414] font-medium">{receipt.customerName}</p>
                <p>
                  {receipt.address}, {receipt.cityPostal}, {receipt.country}
                </p>
                <p>
                  {receipt.email} · {receipt.phone}
                </p>
              </div>

              <div className="border-t border-b border-[#E3DFD7] py-4 space-y-2.5">
                {receipt.items.map((item) => (
                  <div
                    key={item.cartKey}
                    className="flex items-baseline justify-between gap-4 text-xs"
                  >
                    <span className="text-[#141414]">
                      {item.quantity} × {item.product.brand} {item.product.name} ({item.size})
                    </span>
                    <span className="tabular-nums font-medium text-[#141414] shrink-0">
                      {formatPrice(item.product.priceUsd * item.quantity, receipt.currency)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-[#5C5852]">
                  <span>Insured Express Courier</span>
                  <span className="tabular-nums">
                    {receipt.shippingUsd === 0
                      ? 'Complimentary'
                      : formatPrice(receipt.shippingUsd, receipt.currency)}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-semibold text-[#141414] pt-2 border-t border-[#EFECE6]">
                  <span>Total Settled</span>
                  <span className="tabular-nums">
                    {formatPrice(receipt.totalUsd, receipt.currency)}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {step !== 'confirmed' && items.length > 0 && (
          <div className="p-6 bg-white border-t border-[#E3DFD7] space-y-4 shrink-0">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#5C5852]">
                <span>Subtotal</span>
                <span className="tabular-nums text-[#141414]">
                  {formatPrice(subtotalUsd, currency)}
                </span>
              </div>
              <div className="flex justify-between text-[#5C5852]">
                <span>Insured White-Glove Courier</span>
                <span className="tabular-nums text-[#141414]">
                  {shippingUsd === 0 ? 'Complimentary' : formatPrice(shippingUsd, currency)}
                </span>
              </div>
              <div className="flex justify-between text-sm font-semibold text-[#141414] pt-2 border-t border-[#EFECE6]">
                <span>Total</span>
                <span className="tabular-nums">{formatPrice(totalUsd, currency)}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3.5 min-h-[46px] bg-[#141414] text-[#F8F7F4] text-xs font-medium tracking-[0.08em] uppercase hover:bg-[#2A2825] transition-colors cursor-pointer"
              >
                Proceed to Private Checkout
              </button>
            ) : (
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="px-4 py-3.5 min-h-[46px] border border-[#E3DFD7] text-xs font-medium uppercase tracking-[0.06em] text-[#141414] hover:border-[#141414] transition-colors cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="private-checkout-form"
                  className="flex-1 py-3.5 min-h-[46px] bg-[#141414] text-[#F8F7F4] text-xs font-medium tracking-[0.08em] uppercase hover:bg-[#2A2825] transition-colors cursor-pointer"
                >
                  Confirm Order · {formatPrice(totalUsd, currency)}
                </button>
              </div>
            )}
          </div>
        )}

        {step === 'confirmed' && (
          <div className="p-6 bg-white border-t border-[#E3DFD7] shrink-0">
            <button
              type="button"
              onClick={handleClose}
              className="w-full py-3.5 min-h-[46px] bg-[#141414] text-[#F8F7F4] text-xs font-medium tracking-[0.08em] uppercase hover:bg-[#2A2825] transition-colors cursor-pointer"
            >
              Continue Exploring Solomajesty
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
