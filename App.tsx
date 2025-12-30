import React from 'react';
import './index.css';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import { WeblixHero } from './components/sections/Hero';
import { ServicesHero } from './components/sections/ServicesHero';
import { Services } from './components/sections/Services';
import { Process } from './components/sections/Process';
import { WhyChooseUs } from './components/sections/WhyChooseUs';
import { ProjectGallery } from './components/sections/ProjectGallery';
import { ProjectGrid } from './components/sections/ProjectGrid';
import { PortfolioHero } from './components/sections/PortfolioHero';
import { TrustSignals } from './components/sections/ProcessTimeline';
import { Testimonials } from './components/sections/Testimonials';
import { Pricing } from './components/sections/Pricing';
import { FAQ } from './components/sections/FAQ';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/sections/Footer';
import { Background } from './components/visuals/Background';
import CinematicPortfolio from './components/sections/CinematicPortfolio';
import ProcessSection from './components/sections/ProcessSection';
import { ServiceBreakdown } from './components/sections/Engagement';
import BookingTerminal from './components/sections/BookingTerminal';
import SmoothScroll from './components/lenis/LenisProvider';
import AgencyHero from './components/sections/AgencyHero';
import AgencyValues from './components/sections/AgencyValues';
import AgencyStory from './components/sections/AgencyStory';
import Team from './components/sections/CapabilitiesSection';
import AgencyVision from './components/sections/MissionVisionSection';
import TestimonialsSection from './components/sections/TestimonialsSection';
import MilestonesTimeline from './components/sections/MilestonesTimeline';
import ContactHero from './components/sections/ContactHero';
import ContactFormSection from './components/sections/ContactFormSection';
import ContactInformation from './components/sections/ContactInformation';
import TestimonialsCarousel from './components/sections/TestimonialsCarousel';
import FloatingActionButtons from './components/sections/FloatingActionButtons';
import NotFoundPage from './components/sections/NotFoundPage';
import PricingSection from './components/sections/PricingService';
import TestimonialsAndFAQ from './components/sections/TestimonialsAndFAQ';
import { AgencyWhyUs } from './components/sections/AgencyWhyUs';



import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return null;
};

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-carbon-950 text-slate-200">
      <SmoothScroll />
      <ScrollToTop />
      <Background />

      {/* Navbar is always visible */}
      <Navbar />

      <main className="relative z-10 flex flex-col">

        <Routes>

          {/* HOME */}
          <Route
            path="/"
            element={
              <>
                <WeblixHero />
                <CinematicPortfolio />
                <Services />
                <Pricing />

                <Process />
                <WhyChooseUs />
                <Testimonials />
                <FAQ />
                <Contact />
              </>
            }
          />

          {/* SERVICES */}
          <Route
            path="/services"
            element={
              <>
                <ServicesHero />
                <ServiceBreakdown />
                <ProcessSection />
                <PricingSection />
                <TestimonialsAndFAQ />
                <Contact />
               </>
            }
          />

          {/* PORTFOLIO */}
          <Route
            path="/work"
            element={
              <>
                <PortfolioHero />
                <ProjectGrid />
                <TrustSignals />
                <Contact />
              </>
            }
          />


          {/* Agency */}
          <Route
            path='/agency'
            element={
              <>
                <AgencyHero />
                <AgencyVision />
                {/* <AgencyValues /> */}
                <AgencyStory />
                <Team />
                <AgencyWhyUs />
                <MilestonesTimeline />
                <TestimonialsSection />
                <Contact />
              </>
            }
          />

          <Route
            path='/contact'
            element={
              <>
                <ContactHero />
                <ContactFormSection />
                <ContactInformation />
                <TestimonialsCarousel />
               </>
            }
          />

          <Route
            path='*'
            element={
              <>
                <NotFoundPage />
              </>
            }
          />

        </Routes>

      </main>

      <Footer />

      <FloatingActionButtons />
    </div>
  );
};

export default App;
