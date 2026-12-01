import { FileCheck2, HeartHandshake, Microscope } from 'lucide-react';
import { PHILOSOPHY_PILLARS } from '../data/clinicData';

const PILLAR_ICONS = {
  HeartHandshake,
  Microscope,
  FileCheck2,
};

export function PhilosophySection() {
  return (
    <section
      id="about"
      className="w-full bg-surface-container-low py-16 lg:py-24 px-5 lg:px-12 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto flex flex-col space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="h-[1.5px] w-6 bg-primary-container" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.14em] uppercase text-secondary">
                The Practice Philosophy
              </span>
            </div>
            <h2 className="font-serif text-3xl lg:text-4xl font-medium text-primary tracking-tight leading-snug">
              A Calm Sanctuary for Your Dental Health
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col space-y-4">
            <p className="text-base lg:text-[17px] text-on-surface-variant leading-relaxed">
              At THE DENTAL HOME, we believe visits to the dentist should evoke serenity,
              reassurance, and confidence. We deliberately moved away from cold institutional
              settings to create a warm, thoughtfully designed retreat in Shyam Nagar, Jaipur.
            </p>
            <p className="text-sm lg:text-base text-on-surface-variant leading-relaxed">
              Every procedure is approached with gentle bedside empathy, advanced ergonomic
              precision, and strict multi-tier sterilization. Here, unhurried time is spent
              listening to your goals, explaining each step clearly, and crafting personalized
              treatments built to last.
            </p>
          </div>
        </div>

        {/* 3 Feature Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          {PHILOSOPHY_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.iconName];
            return (
              <div
                key={pillar.number}
                className="p-7 lg:p-8 rounded-2xl bg-surface-container-lowest border border-outline-variant/25 flex flex-col space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-surface-container flex items-center justify-center text-primary">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold tracking-widest text-secondary tabular-nums">
                    {pillar.number}.
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-primary leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
