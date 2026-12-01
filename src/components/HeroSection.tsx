import {
  Armchair,
  ArrowRight,
  CheckCircle2,
  Flower2,
  MapPin,
  Phone,
  ScanLine,
  ShieldCheck,
} from 'lucide-react';
import { CLINIC_IMAGES, CLINIC_INFO, TRUST_HIGHLIGHTS } from '../data/clinicData';
import { ImageWithFallback } from './ImageWithFallback';

interface HeroSectionProps {
  onBookClick: () => void;
  onExploreClick: () => void;
}

const TRUST_ICONS = {
  Flower2,
  ScanLine,
  ShieldCheck,
  Armchair,
};

export function HeroSection({ onBookClick, onExploreClick }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative w-full overflow-hidden bg-surface pt-24 pb-14 lg:pt-32 lg:pb-20 px-5 lg:px-12"
    >
      <div className="max-w-7xl mx-auto">
        {/* Subtle Clinical Trust Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-8 mb-8 border-b border-outline-variant/35 text-xs text-secondary">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-medium text-primary">
              <MapPin className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
              <span>{CLINIC_INFO.shortLocation}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>{CLINIC_INFO.doctorName}</span>
            <span aria-hidden="true">·</span>
            <span>Private Dental Suite</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="hidden sm:inline">{CLINIC_INFO.hoursPrimary}</span>
            <span className="hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline tabular-nums"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{CLINIC_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* 12-Column Editorial Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 flex flex-col space-y-6">
            <div className="flex items-center gap-3">
              <span className="h-[1.5px] w-7 bg-primary-container" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
                Modern Dentistry in Shyam Nagar, Jaipur
              </span>
            </div>

            <h1
              className="font-serif text-primary font-semibold tracking-tight leading-[1.12]"
              style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.35rem)' }}
            >
              Your Smile Deserves{' '}
              <span className="italic font-normal text-secondary block sm:inline">
                the Best Care
              </span>
            </h1>

            <p className="text-base lg:text-[17px] text-on-surface-variant leading-relaxed max-w-xl">
              Experience gentle, state-of-the-art dental care in Jaipur designed around comfort,
              precision, and patient wellbeing. We blend clinical expertise with a serene,
              anxiety-free sanctuary.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-primary-container text-on-primary text-xs sm:text-sm font-semibold tracking-wider uppercase shadow-md hover:bg-tertiary transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>Book Appointment</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onExploreClick}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-surface-container text-primary text-xs sm:text-sm font-semibold tracking-wider uppercase hover:bg-surface-container-highest transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Explore Treatments
              </button>
            </div>

            {/* 4-Column Trust Highlights Row */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {TRUST_HIGHLIGHTS.map((item) => {
                const Icon = TRUST_ICONS[item.iconName];
                return (
                  <div
                    key={item.title}
                    className="flex flex-col p-3.5 rounded-xl bg-surface-container-lowest border border-outline-variant/25"
                  >
                    <Icon className="w-5 h-5 text-primary mb-2" aria-hidden="true" />
                    <span className="text-xs font-bold text-primary leading-snug">
                      {item.title}
                    </span>
                    <span className="text-[11px] text-secondary mt-0.5 leading-tight">
                      {item.subtitle}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Arched Suite Frame */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-lg">
              <div
                aria-hidden="true"
                className="absolute -top-6 -right-6 w-64 h-64 rounded-full bg-secondary-fixed/50 blur-3xl -z-10"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-8 -left-6 w-64 h-64 rounded-full bg-surface-container-high/70 blur-3xl -z-10"
              />

              <div className="overflow-hidden rounded-t-[130px] sm:rounded-t-[160px] rounded-b-3xl shadow-xl bg-surface-container-lowest p-2.5 border border-outline-variant/20">
                <ImageWithFallback
                  src={CLINIC_IMAGES.heroSuite}
                  alt="The Dental Home — Sunlit architectural dental operatory suite in Shyam Nagar, Jaipur"
                  fallbackLabel="The Dental Home Operatory Suite"
                  className="w-full h-[340px] sm:h-[440px] object-cover rounded-t-[122px] sm:rounded-t-[152px] rounded-b-2xl"
                />
              </div>

              {/* Floating Suite Marker Card */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:right-6 bg-surface-container-lowest p-4 rounded-xl shadow-lg border border-outline-variant/25 flex items-center gap-3.5 max-w-xs">
                <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-primary" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-secondary">
                    Jaipur Premier Suite
                  </p>
                  <p className="text-sm font-semibold text-primary leading-tight mt-0.5">
                    Anxiety-Free Dentistry
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
