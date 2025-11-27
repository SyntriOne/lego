
import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const benefits = [
    "Same-day & next-day service",
    "Upfront communication",
    "Fully licensed & insured",
    "Eco-friendly disposal",
    "Friendly, professional crew"
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary text-center mb-6">
          Why Choose Junk Hauling Fresno?
        </h2>
        <p className="text-gray-700 text-lg text-center mb-10 leading-relaxed">
          Junk Hauling Fresno delivers fast, reliable, and affordable junk removal services across Fresno and nearby cities. Our team handles all lifting, loading, and hauling so you don’t have to. Whether you’re clearing out a garage, removing old furniture, or handling a full property cleanout, we make it simple and stress-free.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-center space-x-3 bg-white p-4 rounded-lg shadow-sm border border-gray-100">
              <CheckCircle2 className="text-primary w-6 h-6 flex-shrink-0" />
              <span className="text-lg font-medium text-secondary">{benefit}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
