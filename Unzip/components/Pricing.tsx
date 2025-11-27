
import React from 'react';
import { Button } from './Button';

export const Pricing: React.FC = () => {
  return (
    <section className="py-16 bg-gray-50 border-b border-gray-200">
      <div className="container mx-auto px-4 text-center max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary mb-6">
          Call for Pricing
        </h2>
        <p className="text-gray-700 text-lg mb-8 leading-relaxed">
          Junk removal costs depend on the items, volume, and type of cleanout. Instead of guessing, we provide fast, upfront quotes over the phone.
        </p>
        <Button text="Call Now for Pricing" />
      </div>
    </section>
  );
};
