import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import DashboardPreview from '../components/DashboardPreview';
import HowItWorks from '../components/HowItWorks';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

export default function Home({ theme, toggleTheme }) {
  return (
    <div className="min-h-screen bg-main-bg text-text-main font-sans transition-colors duration-200">
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main>
        {/* Home Page Sections */}
        <Hero />
        
        {/* Core Features */}
        <Features />
        
        {/* Simulated dashboard preview */}
        <DashboardPreview />
        
        {/* User onboarding flow steps */}
        <HowItWorks />
        
        {/* Call to Action banner */}
        <CTA />
      </main>

      {/* Footer info links */}
      <Footer />
    </div>
  );
}
