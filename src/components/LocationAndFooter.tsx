import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { CLINIC_IMAGES, CLINIC_INFO } from '../data/clinicData';
import { ImageWithFallback } from './ImageWithFallback';

export function LocationAndFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CLINIC_INFO.address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable in restricted environments
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Location & Clinic Hours Section */}
      <section
        id="contact"
        className="w-full bg-surface py-16 lg:py-24 px-5 lg:px-12 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Details Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <span className="h-[1.5px] w-6 bg-primary-container" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-[0.14em] uppercase text-secondary">
                  Visit Our Studio
                </span>
              </div>
              <h2 className="font-serif text-3xl lg:text-4xl font-medium text-primary tracking-tight">
                Location &amp; Clinic Hours
              </h2>
            </div>

            <div className="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant/25 space-y-5">
              {/* Address */}
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-primary shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="space-y-1.5 min-w-0">
                  <p className="text-sm font-bold text-primary">Clinic Address</p>
                  <address className="text-sm text-on-surface-variant not-italic leading-relaxed">
                    {CLINIC_INFO.address}
                  </address>
                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <a
                      href={CLINIC_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                    >
                      <span>Get Directions</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="inline-flex items-center gap-1 text-xs font-medium text-secondary hover:text-primary cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                          <span className="text-primary font-semibold">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy Address</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-primary shrink-0 mt-0.5">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-bold text-primary">Direct Line</p>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="text-sm text-on-surface-variant hover:text-primary transition-colors block mt-0.5 tabular-nums"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-primary shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-bold text-primary">Hours of Operation</p>
                  <div className="text-sm text-on-surface-variant mt-0.5 space-y-0.5">
                    <p>{CLINIC_INFO.hoursPrimary}</p>
                    <p className="text-secondary text-xs">{CLINIC_INFO.hoursSunday}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Consultation Card */}
            <a
              href={CLINIC_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 rounded-2xl bg-surface-container text-primary hover:bg-surface-container-highest transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-bold">Direct WhatsApp Consultation</p>
                  <p className="text-xs text-secondary tabular-nums">
                    {CLINIC_INFO.phoneDisplay} · Instant Desk Support
                  </p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
            </a>
          </div>

          {/* Right Neighborhood Map Card */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative w-full h-[320px] sm:h-[420px] lg:h-full min-h-[380px] rounded-2xl overflow-hidden shadow-lg border border-outline-variant/25 bg-surface-container">
              <ImageWithFallback
                src={CLINIC_IMAGES.neighborhoodMap}
                alt="Neighborhood map showing The Dental Home near New Sanganer Road, Vivek Vihar, Shyam Nagar, Jaipur"
                fallbackLabel="659, New Sanganer Road, Vivek Vihar, Shyam Nagar, Jaipur"
                className="w-full h-full object-cover"
              />

              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 bg-surface-container-lowest/95 backdrop-blur-md p-4 rounded-xl shadow-md border border-outline-variant/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-primary-container text-on-primary flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-primary">
                      {CLINIC_INFO.brandName} {CLINIC_INFO.subBrand}
                    </p>
                    <p className="text-xs text-secondary">
                      New Sanganer Road · {CLINIC_INFO.metroLandmark}
                    </p>
                  </div>
                </div>
                <a
                  href={CLINIC_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-primary-container text-on-primary text-xs font-semibold uppercase tracking-wide hover:bg-tertiary transition-colors whitespace-nowrap shrink-0"
                >
                  Open in Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-primary text-on-primary pb-24 md:pb-12">
        <div className="max-w-7xl mx-auto px-5 lg:px-12 pt-14 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">
            <div className="lg:col-span-4 flex flex-col space-y-4">
              <span className="font-serif text-2xl font-semibold tracking-tight text-on-primary">
                {CLINIC_INFO.brandName}
              </span>
              <p className="font-serif italic text-lg text-secondary-fixed max-w-sm">
                Curating calm, bespoke smiles with microscopic clinical precision in the heart of
                Jaipur.
              </p>
              <p className="text-xs text-surface-container-high/90 leading-relaxed">
                An architectural sanctuary dedicated to painless endodontics, gentle restorative
                care, and tranquil patient hospitality.
              </p>
              <div className="pt-1 flex items-center gap-2.5 text-secondary-fixed text-xs font-semibold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Class-B Autoclave Sterilization Standard</span>
              </div>
            </div>

            <div className="lg:col-span-3 flex flex-col space-y-3">
              <h4 className="text-sm font-semibold text-on-primary">Clinic Suite</h4>
              <div className="flex items-start gap-2.5 text-xs text-surface-container-high/90 leading-relaxed">
                <MapPin className="w-4 h-4 text-tertiary-fixed-dim shrink-0 mt-0.5" aria-hidden="true" />
                <address className="not-italic">{CLINIC_INFO.address}</address>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-surface-container-high/90">
                <Phone className="w-4 h-4 text-tertiary-fixed-dim shrink-0" aria-hidden="true" />
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="hover:text-on-primary transition-colors tabular-nums"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-surface-container-high/90 leading-relaxed">
                <Clock className="w-4 h-4 text-tertiary-fixed-dim shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p>Mon – Sat: 9:30 AM – 8:00 PM</p>
                  <p className="text-secondary-fixed-dim mt-0.5">{CLINIC_INFO.hoursSunday}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 flex flex-col space-y-2.5 text-xs">
              <h4 className="text-sm font-semibold text-on-primary mb-1">Navigation</h4>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="text-left text-surface-container-high/90 hover:text-on-primary transition-colors cursor-pointer"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('about')}
                className="text-left text-surface-container-high/90 hover:text-on-primary transition-colors cursor-pointer"
              >
                The Practice
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('doctor')}
                className="text-left text-surface-container-high/90 hover:text-on-primary transition-colors cursor-pointer"
              >
                Dr. Soniya Profile
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('services')}
                className="text-left text-surface-container-high/90 hover:text-on-primary transition-colors cursor-pointer"
              >
                Specialized Care
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('appointment-booking')}
                className="text-left text-surface-container-high/90 hover:text-on-primary transition-colors cursor-pointer"
              >
                Book Appointment
              </button>
            </div>

            <div className="lg:col-span-3 flex flex-col space-y-2.5 text-xs">
              <h4 className="text-sm font-semibold text-on-primary mb-1">Signature Services</h4>
              <span className="text-surface-container-high/90">Single-Sitting Root Canal</span>
              <span className="text-surface-container-high/90">In-Office Laser Whitening</span>
              <span className="text-surface-container-high/90">Ultrasonic Dental Cleaning</span>
              <span className="text-surface-container-high/90">Porcelain Veneers</span>
              <span className="text-surface-container-high/90">Zirconia Crowns &amp; Bridges</span>
              <span className="text-surface-container-high/90">Comprehensive Smile Makeover</span>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-secondary-fixed-dim">
            <p>© {new Date().getFullYear()} THE DENTAL HOME By DR. SONIYA. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-4">
              <span className="text-secondary-fixed">{CLINIC_INFO.councilBadge}</span>
              <span aria-hidden="true">·</span>
              <span>Shyam Nagar, Jaipur</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
