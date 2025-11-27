
import React from 'react';
import { Button } from './Button';

export const FinalCta: React.FC = () => {
  return (
    <section className="py-20 bg-secondary text-white text-center">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-heading font-bold mb-8">
          Need Junk Gone Fast? Call Now!
        </h2>
        <div className="flex justify-center">
          <Button text="Call 559-605-4883" className="text-xl py-4 px-10" />
        </div>
      </div>
    </section>
  );
};
