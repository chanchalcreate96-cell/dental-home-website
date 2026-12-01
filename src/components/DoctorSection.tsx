import { Calendar, MessageSquare, ShieldCheck, Stethoscope } from 'lucide-react';
import { CLINIC_IMAGES, CLINIC_INFO } from '../data/clinicData';
import { ImageWithFallback } from './ImageWithFallback';

interface DoctorSectionProps {
  onScheduleClick: () => void;
}

export function DoctorSection({ onScheduleClick }: DoctorSectionProps) {
  return (
    <section
      id="doctor"
      className="w-full bg-surface-container-lowest py-16 lg:py-24 px-5 lg:px-12 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Portrait Column */}
        <div className="lg:col-span-5">
          <div className="p-3 bg-secondary-fixed/45 rounded-2xl shadow-md relative">
            <ImageWithFallback
              src={CLINIC_IMAGES.doctorPortrait}
              alt={`${CLINIC_INFO.doctorName} — ${CLINIC_INFO.doctorRole} at The Dental Home Jaipur`}
              fallbackLabel={CLINIC_INFO.doctorName}
              className="w-full h-[400px] sm:h-[460px] object-cover object-top rounded-xl"
            />
            <div className="mt-3 sm:mt-0 sm:absolute sm:bottom-6 sm:left-6 sm:right-6 bg-surface-container-lowest/95 backdrop-blur-md p-4 rounded-xl shadow-md border border-outline-variant/25 flex items-center justify-between gap-3">
              <div>
                <p className="text-base font-semibold text-primary">
                  {CLINIC_INFO.doctorName}
                </p>
                <p className="text-[11px] font-semibold text-secondary uppercase tracking-wider mt-0.5">
                  {CLINIC_INFO.doctorRole} · Jaipur
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center shrink-0">
                <Stethoscope className="w-5 h-5" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>

        {/* Narrative & Credentials Column */}
        <div className="lg:col-span-7 flex flex-col space-y-5">
          <div className="flex items-center gap-2.5">
            <span className="h-[1.5px] w-6 bg-primary-container" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-[0.14em] uppercase text-secondary">
              Clinical Leadership · {CLINIC_INFO.councilBadge}
            </span>
          </div>

          <h2 className="font-serif text-3xl lg:text-4xl font-medium text-primary tracking-tight">
            Meet Your Dentist — {CLINIC_INFO.doctorName}
          </h2>

          <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
            {CLINIC_INFO.doctorCredentials}
          </p>

          <blockquote className="font-serif italic text-lg lg:text-xl text-secondary leading-relaxed">
            “Dental care is an intimate health partnership. When patients are heard and respected,
            anxiety naturally gives way to trust.”
          </blockquote>

          <p className="text-sm lg:text-base text-on-surface-variant leading-relaxed">
            {CLINIC_INFO.doctorName} serves as the lead dental surgeon at The Dental Home, bringing
            a deeply patient-centric, empathetic ethos to clinical dentistry in Jaipur. Her
            practice is built around listening attentively to patient concerns, conducting thorough
            assessments, and demystifying procedures so every person feels in control of their
            care.
          </p>

          <p className="text-sm lg:text-base text-on-surface-variant leading-relaxed">
            Dedicated to impeccable clinical hygiene and durable restorative outcomes, Dr. Soniya
            personally oversees sterilization protocols and treatment planning for every patient
            visiting the Vivek Vihar studio.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="flex items-start gap-3 p-4 rounded-xl bg-surface-container-low border border-outline-variant/25">
              <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-primary">
                  Uncompromising Sterilization
                </p>
                <p className="text-xs text-secondary mt-0.5">
                  Class-B autoclave protocol followed for every instrument
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 rounded-xl bg-surface-container-low border border-outline-variant/25">
              <MessageSquare className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-primary">Transparent Dialogue</p>
                <p className="text-xs text-secondary mt-0.5">
                  Clear procedure &amp; fee explanations before starting
                </p>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={onScheduleClick}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-primary-container text-on-primary text-xs font-semibold uppercase tracking-wider hover:bg-tertiary transition-colors shadow cursor-pointer"
            >
              <span>Schedule with Dr. Soniya</span>
              <Calendar className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
