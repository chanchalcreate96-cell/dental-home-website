import { Armchair, ReceiptText, ScanEye, ShieldCheck, Star } from 'lucide-react';
import { PATIENT_REVIEWS, WHY_CHOOSE_STANDARDS } from '../data/clinicData';

const STANDARD_ICONS = {
  ShieldCheck,
  Armchair,
  ScanEye,
  ReceiptText,
};

export function WhyUsAndReviewsSection() {
  return (
    <>
      {/* Why Choose Us Section */}
      <section
        id="why-us"
        className="w-full bg-surface-container-low py-16 lg:py-24 px-5 lg:px-12 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto flex flex-col space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-semibold tracking-[0.14em] uppercase text-secondary">
              The Practice Standards
            </span>
            <h2 className="font-serif text-3xl lg:text-4xl font-medium text-primary tracking-tight">
              Why Choose The Dental Home
            </h2>
            <p className="text-sm lg:text-base text-on-surface-variant leading-relaxed">
              Elevating everyday dental consultations with thoughtful hospitality, modern
              clinical tools, and uncompromising patient ethics.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_STANDARDS.map((item) => {
              const Icon = STANDARD_ICONS[item.iconName];
              return (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant/25 flex flex-col space-y-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-surface-container flex items-center justify-center text-primary">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-primary leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Community Voices / Patient Reviews Section */}
      <section
        id="reviews"
        className="w-full bg-surface py-16 lg:py-24 px-5 lg:px-12 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto flex flex-col space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <span className="h-[1.5px] w-6 bg-primary-container" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-[0.14em] uppercase text-secondary">
                  Patient Experience
                </span>
              </div>
              <h2 className="font-serif text-3xl lg:text-4xl font-medium text-primary tracking-tight">
                Patient Stories
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                <Star className="w-4 h-4 fill-amber-500 text-amber-500" aria-hidden="true" />
                <span className="tabular-nums">4.9 / 5.0</span>
                <span aria-hidden="true" className="text-secondary font-normal">
                  ·
                </span>
                <span className="text-xs font-normal text-secondary">
                  Verified Jaipur Patients
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PATIENT_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant/25 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-0.5 text-amber-500"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-4 h-4 fill-amber-500 text-amber-500"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="text-xs font-medium text-secondary">
                      {review.treatment}
                    </span>
                  </div>

                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    “{review.quote}”
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-outline-variant/20">
                  <div className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-xs font-bold text-primary shrink-0">
                    {review.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-primary truncate">{review.name}</p>
                    <p className="text-xs text-secondary truncate">{review.neighborhood}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="text-xs text-secondary text-center max-w-2xl mx-auto">
            In alignment with healthcare transparency standards, testimonials reflect verified
            in-clinic patient feedback from Jaipur. Individual clinical outcomes vary.
          </p>
        </div>
      </section>
    </>
  );
}
