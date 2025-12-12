import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PillarsSection from './components/PillarsSection';
import ScheduleSection from './components/ScheduleSection';
import ActivitiesSection from './components/ActivitiesSection';
import ProjectShowcase from './components/ProjectShowcase';
import TestimonialsSection from './components/TestimonialsSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white scroll-smooth">

      {/* Navbar */}
      <Navbar />

      {/* HOME */}
      <section id="home">
        <HeroSection />
      </section>

      {/* PROGRAM / PILLARS */}
      <section id="pillars">
        <PillarsSection />
      </section>

      {/* SCHEDULE */}
      <section id="schedule">
        <ScheduleSection />
      </section>

      {/* ACTIVITIES */}
      <section id="activities">
        <ActivitiesSection />
      </section>

      {/* PROJECT SHOWCASE */}
      <section id="projects">
        <ProjectShowcase />
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials">
        <TestimonialsSection />
      </section>

      {/* CONTACT (pakai bagian Footer) */}
      <section id="contact">
        <Footer />
      </section>

    </div>
  );
}
