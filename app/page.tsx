import React from 'react';
import Hero from '../components/Hero';
import Benefits from '../components/Benefits';
import HowItWorks from '../components/HowItWorks';
import Testimonials from '../components/Testimonials';
import Guarantee from '../components/Guarantee';
import CTA from '../components/CTA';
import FAQ from '../components/FAQ';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Hero />
      <div className="max-w-5xl mx-auto px-4">
        <Benefits />
        <HowItWorks />
        <Testimonials />
        <Guarantee />
        <CTA />
        <FAQ />
      </div>
      <Footer />
    </>
  );
}
