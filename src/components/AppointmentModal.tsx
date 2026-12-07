import { CheckCircle2, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AppointmentModal({ isOpen, onClose }: AppointmentModalProps) {
  const [salon, setSalon] = useState('Milan · Via Gesù Private Salon');
  const [clientName, setClientName] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [focusArea, setFocusArea] = useState('Made-to-Measure Tailoring');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setClientName('');
    setEmail('');
    setPreferredDate('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="appointment-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleResetAndClose();
      }}
    >
      <div className="relative w-full max-w-[540px] bg-[#F8F7F4] border border-[#E3DFD7] p-6 md:p-8 shadow-2xl">
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close appointment modal"
          className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center border border-[#E3DFD7] bg-white text-[#141414] hover:border-[#141414] cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#5C5852]">
                Private Client Services
              </p>
              <h2 id="appointment-title" className="mt-1 font-display text-3xl text-[#141414]">
                Request a Fitting Consultation
              </h2>
            </div>

            <div>
              <label htmlFor="apt-salon" className="block text-xs font-medium text-[#141414]">
                Preferred Salon
              </label>
              <select
                id="apt-salon"
                value={salon}
                onChange={(e) => setSalon(e.target.value)}
                className="mt-1.5 w-full px-3.5 py-2.5 min-h-[42px] bg-white border border-[#E3DFD7] text-sm text-[#141414] focus:outline-none focus:border-[#141414]"
              >
                <option>Milan · Via Gesù Private Salon</option>
                <option>London · Mount Street Atelier</option>
                <option>New York · Madison Avenue Suite</option>
                <option>Private Video &amp; Traveling Tailor</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="apt-name" className="block text-xs font-medium text-[#141414]">
                  Client Name *
                </label>
                <input
                  id="apt-name"
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Julian Vance"
                  className="mt-1.5 w-full px-3.5 py-2.5 min-h-[42px] bg-white border border-[#E3DFD7] text-sm text-[#141414] focus:outline-none focus:border-[#141414]"
                />
              </div>
              <div>
                <label htmlFor="apt-email" className="block text-xs font-medium text-[#141414]">
                  Email Address *
                </label>
                <input
                  id="apt-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="client@domain.com"
                  className="mt-1.5 w-full px-3.5 py-2.5 min-h-[42px] bg-white border border-[#E3DFD7] text-sm text-[#141414] focus:outline-none focus:border-[#141414]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="apt-date" className="block text-xs font-medium text-[#141414]">
                  Preferred Date
                </label>
                <input
                  id="apt-date"
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="mt-1.5 w-full px-3.5 py-2.5 min-h-[42px] bg-white border border-[#E3DFD7] text-sm text-[#141414] focus:outline-none focus:border-[#141414]"
                />
              </div>
              <div>
                <label htmlFor="apt-focus" className="block text-xs font-medium text-[#141414]">
                  Consultation Focus
                </label>
                <select
                  id="apt-focus"
                  value={focusArea}
                  onChange={(e) => setFocusArea(e.target.value)}
                  className="mt-1.5 w-full px-3.5 py-2.5 min-h-[42px] bg-white border border-[#E3DFD7] text-sm text-[#141414] focus:outline-none focus:border-[#141414]"
                >
                  <option>Made-to-Measure Tailoring</option>
                  <option>Vicuña &amp; Cashmere Outerwear</option>
                  <option>Eveningwear &amp; Black Tie</option>
                  <option>Private Horology Viewing</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 min-h-[46px] bg-[#141414] text-[#F8F7F4] text-xs font-medium tracking-[0.08em] uppercase hover:bg-[#2A2825] transition-colors cursor-pointer"
            >
              Submit Appointment Request
            </button>
          </form>
        ) : (
          <div className="py-4 space-y-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-[#141414] shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#7A5C38]">
                  Appointment Request Registered
                </p>
                <h3 className="mt-1 font-display text-2xl text-[#141414]">
                  Your Private Salon Concierge Will Confirm Shortly
                </h3>
              </div>
            </div>
            <p className="text-sm text-[#5C5852]">
              Request logged for <strong className="text-[#141414]">{clientName}</strong> at{' '}
              <strong className="text-[#141414]">{salon}</strong> ({focusArea}
              {preferredDate ? ` · ${preferredDate}` : ''}). Confirmation details have been prepared
              for {email}.
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="w-full py-3 min-h-[44px] bg-[#141414] text-[#F8F7F4] text-xs font-medium tracking-[0.08em] uppercase hover:bg-[#2A2825] transition-colors cursor-pointer"
            >
              Return to Solomajesty
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
