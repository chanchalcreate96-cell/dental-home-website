import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Crown,
  Gem,
  HeartPulse,
  ShieldCheck,
  SmilePlus,
  Sparkles,
  Stethoscope,
  X,
} from 'lucide-react';
import {
  CLINIC_IMAGES,
  DENTAL_SERVICES,
  type DentalService,
  type ServiceCategory,
} from '../data/clinicData';
import { ImageWithFallback } from './ImageWithFallback';

interface ServicesSectionProps {
  onSelectServiceForBooking: (bookingKey: string) => void;
}

const SERVICE_ICONS = {
  HeartPulse,
  Sparkles,
  ShieldCheck,
  Gem,
  Crown,
  Stethoscope,
  SmilePlus,
};

const FILTER_OPTIONS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Care' },
  { id: 'restorative', label: 'Restorative' },
  { id: 'aesthetic', label: 'Aesthetic' },
  { id: 'preventive', label: 'Preventive' },
];

export function ServicesSection({ onSelectServiceForBooking }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [inspectedService, setInspectedService] = useState<DentalService | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInspectedService(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const regularServices = DENTAL_SERVICES.filter(
    (s) => !s.featured && (activeCategory === 'all' || s.category === activeCategory)
  );
  const signatureService = DENTAL_SERVICES.find((s) => s.featured);
  const showSignature =
    signatureService &&
    (activeCategory === 'all' || signatureService.category === activeCategory);

  return (
    <section
      id="services"
      className="w-full bg-surface py-16 lg:py-24 px-5 lg:px-12 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto flex flex-col space-y-10">
        {/* Section Header + Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-2.5">
              <span className="h-[1.5px] w-6 bg-primary-container" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.14em] uppercase text-secondary">
                Clinical Spectrum
              </span>
            </div>
            <h2 className="font-serif text-3xl lg:text-4xl font-medium text-primary tracking-tight">
              Specialized Care &amp; Treatments
            </h2>
            <p className="text-sm lg:text-base text-on-surface-variant leading-relaxed">
              Preventive, therapeutic, and aesthetic oral healthcare executed under meticulous
              hospital-grade sterilization standards.
            </p>
          </div>

          {/* Interactive Category Tabs */}
          <div
            role="tablist"
            aria-label="Filter dental treatments by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-surface-container-low rounded-xl border border-outline-variant/30 self-start"
          >
            {FILTER_OPTIONS.map((opt) => {
              const isSelected = activeCategory === opt.id;
              return (
                <button
                  key={opt.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(opt.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary ${
                    isSelected
                      ? 'bg-primary-container text-on-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-primary hover:bg-surface-container'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {regularServices.map((service) => {
            const Icon = SERVICE_ICONS[service.iconName];
            return (
              <article
                key={service.id}
                className="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant/25 hover:border-outline-variant/70 transition-all duration-200 flex flex-col justify-between space-y-5 group"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary-container group-hover:text-on-primary transition-colors">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-medium text-secondary">
                      {service.categoryLabel} · {service.duration}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-primary leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {service.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-outline-variant/20 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectServiceForBooking(service.bookingKey)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-tertiary-container transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Book Consultation</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setInspectedService(service)}
                    className="text-xs font-medium text-secondary hover:text-primary underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Protocol Details
                  </button>
                </div>
              </article>
            );
          })}

          {/* 7. Signature Comprehensive Smile Makeover Card */}
          {showSignature && signatureService && (
            <article className="md:col-span-2 lg:col-span-3 rounded-2xl bg-primary text-on-primary overflow-hidden shadow-lg grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 p-7 lg:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary-fixed">
                    <SmilePlus className="w-4 h-4" aria-hidden="true" />
                    <span>Comprehensive Aesthetic Care · Signature Program</span>
                  </div>
                  <h3 className="font-serif text-2xl lg:text-3xl font-medium text-on-primary">
                    {signatureService.title}
                  </h3>
                  <p className="text-sm lg:text-base text-primary-fixed-dim leading-relaxed max-w-2xl">
                    {signatureService.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-primary-fixed pt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-tertiary-fixed-dim" aria-hidden="true" />
                    <span>3D Digital Mock-Up</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-tertiary-fixed-dim" aria-hidden="true" />
                    <span>Custom Mock Fitting</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-tertiary-fixed-dim" aria-hidden="true" />
                    <span>Facial Proportion Analysis</span>
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => onSelectServiceForBooking(signatureService.bookingKey)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-surface-container-lowest text-primary text-xs font-semibold uppercase tracking-wider hover:bg-secondary-fixed transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Plan My Makeover</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setInspectedService(signatureService)}
                    className="text-xs font-medium text-primary-fixed hover:text-on-primary underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    View Program Steps
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-full">
                <ImageWithFallback
                  src={CLINIC_IMAGES.smileAesthetic}
                  alt="Natural radiant smile result from Comprehensive Smile Makeover at The Dental Home"
                  fallbackLabel="Comprehensive Smile Makeover Preview"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="hidden lg:block absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-primary to-transparent"
                />
              </div>
            </article>
          )}
        </div>
      </div>

      {/* Treatment Protocol Details Modal */}
      {inspectedService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/45 backdrop-blur-sm"
        >
          <div
            onClick={() => setInspectedService(null)}
            className="absolute inset-0"
            aria-hidden="true"
          />
          <div className="relative bg-surface-container-lowest rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-outline-variant/30 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                  {inspectedService.categoryLabel}
                </p>
                <h3
                  id="service-modal-title"
                  className="font-serif text-2xl font-medium text-primary mt-1"
                >
                  {inspectedService.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close treatment details"
                onClick={() => setInspectedService(null)}
                className="min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center text-secondary hover:bg-surface-container hover:text-primary transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-on-surface-variant leading-relaxed">
              {inspectedService.detailDescription}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl bg-surface-container-low text-xs">
              <div className="flex items-center gap-2 text-primary font-medium">
                <Clock className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                <span>Typical Visit: {inspectedService.duration}</span>
              </div>
              <div className="flex items-center gap-2 text-primary font-medium">
                <ShieldCheck className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                <span>{inspectedService.comfortNote}</span>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                Clinical Highlights
              </p>
              <ul className="space-y-2">
                {inspectedService.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2 text-sm text-on-surface"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  const key = inspectedService.bookingKey;
                  setInspectedService(null);
                  onSelectServiceForBooking(key);
                }}
                className="flex-1 py-3 px-5 rounded-full bg-primary-container text-on-primary text-xs font-semibold uppercase tracking-wider hover:bg-tertiary transition-colors cursor-pointer"
              >
                Book This Treatment
              </button>
              <button
                type="button"
                onClick={() => setInspectedService(null)}
                className="py-3 px-5 rounded-full bg-surface-container text-primary text-xs font-semibold uppercase tracking-wider hover:bg-surface-container-highest transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
