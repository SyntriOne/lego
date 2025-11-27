import React from 'react';
import { Header } from './components/Header';
import { CtaBlock } from './components/CtaBlock';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Services } from './components/Services';
import { HowItWorks } from './components/HowItWorks';
import { Pricing } from './components/Pricing';
import { ServiceAreas } from './components/ServiceAreas';
import { Reviews } from './components/Reviews';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="font-sans text-secondary min-h-screen flex flex-col bg-white">
      <Header />
      <CtaBlock />
      <WhyChooseUs />
      <Services />
      <HowItWorks />
      <Pricing />
      <ServiceAreas />
      <Reviews />
      <FinalCta />
      <Footer />
    </div>
  );
};

export default App;