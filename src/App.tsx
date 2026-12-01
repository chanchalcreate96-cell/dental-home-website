import { useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { DoctorSection } from './components/DoctorSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LocationAndFooter } from './components/LocationAndFooter';
import { PhilosophySection } from './components/PhilosophySection';
import { QuickConnectBar } from './components/QuickConnectBar';
import { ServicesSection } from './components/ServicesSection';
import { WhyUsAndReviewsSection } from './components/WhyUsAndReviewsSection';

export default function App() {
  const [selectedServiceKey, setSelectedServiceKey] = useState('general');

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectServiceForBooking = (bookingKey: string) => {
    setSelectedServiceKey(bookingKey);
    scrollToSection('appointment-booking');
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header onBookClick={() => scrollToSection('appointment-booking')} />

      <main className="flex-1 w-full">
        <HeroSection
          onBookClick={() => scrollToSection('appointment-booking')}
          onExploreClick={() => scrollToSection('services')}
        />
        <PhilosophySection />
        <ServicesSection onSelectServiceForBooking={handleSelectServiceForBooking} />
        <DoctorSection onScheduleClick={() => scrollToSection('appointment-booking')} />
        <WhyUsAndReviewsSection />
        <BookingSection
          selectedServiceKey={selectedServiceKey}
          onServiceKeyChange={setSelectedServiceKey}
        />
        <LocationAndFooter />
      </main>

      <QuickConnectBar onBookClick={() => scrollToSection('appointment-booking')} />
    </div>
  );
}
