import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  FileText,
  MessageCircle,
  Printer,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  BOOKING_SERVICES,
  CLINIC_INFO,
  TIME_SLOTS,
  type AppointmentRequest,
} from '../data/clinicData';

interface BookingSectionProps {
  selectedServiceKey: string;
  onServiceKeyChange: (key: string) => void;
}

const STORAGE_KEY = 'tdh_saved_appointment_v1';

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function BookingSection({
  selectedServiceKey,
  onServiceKeyChange,
}: BookingSectionProps) {
  const todayIso = getTodayIso();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState(todayIso);
  const [preferredSlot, setPreferredSlot] = useState<'morning' | 'afternoon' | 'evening'>(
    'evening'
  );
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [savedRequest, setSavedRequest] = useState<AppointmentRequest | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as AppointmentRequest;
        if (parsed?.referenceId) {
          setSavedRequest(parsed);
        }
      }
    } catch {
      // ignore invalid localStorage data
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const cleanedName = fullName.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (cleanedName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }

    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      setFormError('Please enter a valid 10-digit Indian phone number (e.g. +91 98765 43210).');
      return;
    }

    if (!preferredDate) {
      setFormError('Please select your preferred consultation date.');
      return;
    }

    const refNum = Math.floor(1000 + Math.random() * 9000);
    const request: AppointmentRequest = {
      referenceId: `TDH-${new Date().getFullYear()}-${refNum}`,
      fullName: cleanedName,
      phone: phone.trim(),
      preferredDate,
      preferredSlot,
      serviceKey: selectedServiceKey || 'general',
      notes: notes.trim(),
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(request));
    } catch {
      // ignore quota errors
    }

    setSavedRequest(request);
    setModalOpen(true);
    setFullName('');
    setPhone('');
    setNotes('');
  };

  const getServiceLabel = (key: string) =>
    BOOKING_SERVICES.find((s) => s.key === key)?.label || 'General Checkup & Consultation';

  const getSlotWindow = (slotId: 'morning' | 'afternoon' | 'evening') => {
    const slot = TIME_SLOTS.find((s) => s.id === slotId);
    return slot ? `${slot.label} (${slot.window})` : slotId;
  };

  const buildWhatsAppConfirmationHref = (req: AppointmentRequest) => {
    const text = `Hello Dr. Soniya's Desk, I requested an appointment at The Dental Home.\nRef: ${req.referenceId}\nName: ${req.fullName}\nPhone: ${req.phone}\nDate: ${req.preferredDate}\nSlot: ${getSlotWindow(req.preferredSlot)}\nService: ${getServiceLabel(req.serviceKey)}`;
    return `https://wa.me/919950055437?text=${encodeURIComponent(text)}`;
  };

  return (
    <section
      id="appointment-booking"
      className="w-full bg-surface-container-low py-16 lg:py-24 px-5 lg:px-12 scroll-mt-20"
    >
      <div className="max-w-4xl mx-auto flex flex-col space-y-8">
        <div className="text-center space-y-2.5">
          <span className="text-xs font-semibold tracking-[0.14em] uppercase text-secondary">
            Effortless Scheduling
          </span>
          <h2 className="font-serif text-3xl lg:text-4xl font-medium text-primary tracking-tight">
            Request an Appointment
          </h2>
          <p className="text-sm lg:text-base text-on-surface-variant max-w-xl mx-auto leading-relaxed">
            Reserve your preferred consultation window. Our care desk coordinator will call or
            WhatsApp you promptly to confirm your slot.
          </p>
        </div>

        {/* Saved Consultation Slip Quick Bar (if user already submitted in-session) */}
        {savedRequest && (
          <div className="bg-surface-container-lowest border border-outline-variant/40 rounded-xl px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3 text-xs sm:text-sm">
              <CheckCircle2 className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
              <div>
                <span className="font-semibold text-primary">
                  Latest Consultation Slip ({savedRequest.referenceId})
                </span>
                <span className="text-secondary block sm:inline sm:ml-2">
                  {savedRequest.fullName} · {savedRequest.preferredDate}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container text-primary text-xs font-semibold hover:bg-surface-container-highest transition-colors self-start sm:self-auto cursor-pointer whitespace-nowrap shrink-0"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>View Slip</span>
            </button>
          </div>
        )}

        {/* Booking Card */}
        <div className="bg-surface-container-lowest p-6 sm:p-8 lg:p-10 rounded-2xl shadow-lg border border-outline-variant/25">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6" noValidate>
            {/* Full Name */}
            <div className="flex flex-col space-y-2">
              <label htmlFor="fullName" className="text-xs font-semibold text-primary">
                Full Name *
              </label>
              <input
                id="fullName"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Rajesh Sharma"
                className="w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface text-sm border border-transparent focus:border-primary-container focus:bg-surface-container-lowest focus:outline-none transition-colors"
              />
            </div>

            {/* Phone Number */}
            <div className="flex flex-col space-y-2">
              <label htmlFor="phoneNumber" className="text-xs font-semibold text-primary">
                Contact Phone (+91) *
              </label>
              <input
                id="phoneNumber"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface text-sm border border-transparent focus:border-primary-container focus:bg-surface-container-lowest focus:outline-none transition-colors tabular-nums"
              />
            </div>

            {/* Preferred Date */}
            <div className="flex flex-col space-y-2">
              <label htmlFor="preferredDate" className="text-xs font-semibold text-primary">
                Preferred Date *
              </label>
              <input
                id="preferredDate"
                type="date"
                required
                min={todayIso}
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface text-sm border border-transparent focus:border-primary-container focus:bg-surface-container-lowest focus:outline-none transition-colors tabular-nums"
              />
            </div>

            {/* Preferred Time Slot Segmented Selector */}
            <div className="flex flex-col space-y-2">
              <span className="text-xs font-semibold text-primary">Preferred Time Slot *</span>
              <div
                role="radiogroup"
                aria-label="Preferred Time Slot"
                className="grid grid-cols-3 gap-2"
              >
                {TIME_SLOTS.map((slot) => {
                  const active = preferredSlot === slot.id;
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setPreferredSlot(slot.id)}
                      className={`py-2.5 px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer flex flex-col items-center justify-center ${
                        active
                          ? 'bg-primary-container text-on-primary shadow-sm'
                          : 'bg-surface-container-low text-primary hover:bg-surface-container'
                      }`}
                    >
                      <span>{slot.label}</span>
                      <span
                        className={`text-[10px] font-normal mt-0.5 tabular-nums ${
                          active ? 'text-primary-fixed-dim' : 'text-secondary'
                        }`}
                      >
                        {slot.id === 'morning'
                          ? '10 AM–1 PM'
                          : slot.id === 'afternoon'
                            ? '1 PM–5 PM'
                            : '5 PM–8 PM'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Service Needed */}
            <div className="flex flex-col space-y-2 md:col-span-2">
              <label htmlFor="serviceNeeded" className="text-xs font-semibold text-primary">
                Service Needed *
              </label>
              <select
                id="serviceNeeded"
                required
                value={selectedServiceKey}
                onChange={(e) => onServiceKeyChange(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface text-sm border border-transparent focus:border-primary-container focus:bg-surface-container-lowest focus:outline-none transition-colors cursor-pointer"
              >
                {BOOKING_SERVICES.map((svc) => (
                  <option key={svc.key} value={svc.key}>
                    {svc.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Additional Notes */}
            <div className="flex flex-col space-y-2 md:col-span-2">
              <label htmlFor="symptoms" className="text-xs font-semibold text-primary">
                Additional Notes or Symptoms (Optional)
              </label>
              <textarea
                id="symptoms"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Describe any pain, sensitivity, duration of symptoms, or anxiety preferences..."
                className="w-full px-4 py-3 rounded-lg bg-surface-container-low text-on-surface text-sm border border-transparent focus:border-primary-container focus:bg-surface-container-lowest focus:outline-none transition-colors resize-none"
              />
            </div>

            {formError && (
              <div
                role="alert"
                className="md:col-span-2 px-4 py-3 rounded-lg bg-error-container text-on-error-container text-xs font-medium"
              >
                {formError}
              </div>
            )}

            {/* Submit & Reassurance */}
            <div className="md:col-span-2 flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-2 text-secondary text-xs">
                <ShieldCheck className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span>Our coordinator calls back within 30–60 mins to confirm</span>
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-primary-container text-on-primary text-xs font-semibold uppercase tracking-wider shadow hover:bg-tertiary transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Confirm Appointment Request
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Instant Consultation Slip Confirmation Modal */}
      {modalOpen && savedRequest && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/45 backdrop-blur-sm"
        >
          <div
            onClick={() => setModalOpen(false)}
            className="absolute inset-0"
            aria-hidden="true"
          />
          <div
            id="consultation-slip-printable"
            className="relative bg-surface-container-lowest rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-outline-variant/30 space-y-5"
          >
            <button
              type="button"
              aria-label="Close confirmation modal"
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center text-secondary hover:bg-surface-container hover:text-primary transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-2 pt-2">
              <div className="w-14 h-14 rounded-full bg-surface-container mx-auto flex items-center justify-center text-primary">
                <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
              </div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-secondary">
                Instant Consultation Slip · {savedRequest.referenceId}
              </p>
              <h3
                id="booking-modal-title"
                className="font-serif text-2xl font-medium text-primary"
              >
                Appointment Request Received
              </h3>
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                Dr. Soniya’s care desk at Shyam Nagar, Jaipur will reach out shortly to confirm
                your time window.
              </p>
            </div>

            <dl className="bg-surface-container-low rounded-xl p-4 space-y-2.5 text-xs sm:text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-secondary">Patient</dt>
                <dd className="font-semibold text-primary text-right">{savedRequest.fullName}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-secondary">Phone</dt>
                <dd className="font-semibold text-primary tabular-nums text-right">
                  {savedRequest.phone}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-secondary">Preferred Date</dt>
                <dd className="font-semibold text-primary tabular-nums text-right">
                  {savedRequest.preferredDate}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-secondary">Time Window</dt>
                <dd className="font-semibold text-primary text-right">
                  {getSlotWindow(savedRequest.preferredSlot)}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-secondary">Treatment</dt>
                <dd className="font-semibold text-primary text-right">
                  {getServiceLabel(savedRequest.serviceKey)}
                </dd>
              </div>
            </dl>

            <div className="flex flex-col gap-2.5">
              <a
                href={buildWhatsAppConfirmationHref(savedRequest)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-full bg-primary-container text-on-primary text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-tertiary transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Send Slip via WhatsApp</span>
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="py-2.5 px-4 rounded-full bg-surface-container text-primary text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-surface-container-highest transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Print Slip</span>
                </button>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="py-2.5 px-4 rounded-full bg-secondary-container text-primary text-xs font-semibold hover:bg-secondary-fixed-dim transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
