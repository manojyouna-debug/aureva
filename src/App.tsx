import { useState } from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesMarqueeSection } from './components/ServicesMarqueeSection';
import { AboutSection } from './components/AboutSection';
import { ObstetricsSection } from './components/ObstetricsSection';
import { GynecologySection } from './components/GynecologySection';
import { GeneralOpdSection } from './components/GeneralOpdSection';
import { DoctorAndWhySection } from './components/DoctorAndWhySection';
import { MemoriesSection } from './components/MemoriesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { AwarenessSection } from './components/AwarenessSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { DepartmentOption } from './data/clinicData';

export default function App() {
  const [selectedDepartment, setSelectedDepartment] = useState<DepartmentOption>('Gynecology');
  const [selectedServiceNote, setSelectedServiceNote] = useState<string>('');

  const handleBookDepartment = (department?: DepartmentOption, serviceTitle?: string) => {
    if (department) {
      setSelectedDepartment(department);
    }
    if (serviceTitle) {
      setSelectedServiceNote(serviceTitle);
    }
    const target = document.getElementById('appointment-form');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1D1242]">
      <AnnouncementBar />
      <Navbar onBookClick={() => handleBookDepartment()} />

      <main className="flex-1">
        <HeroSection onBookDepartment={handleBookDepartment} />
        <ServicesMarqueeSection onBookDepartment={handleBookDepartment} />
        <AboutSection />
        <ObstetricsSection onBookDepartment={handleBookDepartment} />
        <GynecologySection onBookDepartment={handleBookDepartment} />
        <GeneralOpdSection onBookDepartment={handleBookDepartment} />
        <DoctorAndWhySection onBookDepartment={handleBookDepartment} />
        <MemoriesSection />
        <TestimonialsSection />
        <AwarenessSection />
        <ContactSection
          selectedDepartment={selectedDepartment}
          selectedServiceNote={selectedServiceNote}
          onSelectDepartment={setSelectedDepartment}
        />
      </main>

      <Footer />
    </div>
  );
}
