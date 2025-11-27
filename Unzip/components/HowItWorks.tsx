
import React from 'react';
import { Phone, Clock, Truck } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  return (
    <section className="py-16 bg-secondary text-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-12">
          How It Works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {/* Step 1 */}
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mb-6 text-2xl font-bold shadow-lg">
              <Phone className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold font-heading mb-3">Step 1 — Call Us</h3>
            <p className="text-gray-300 leading-relaxed">
              Call <a href="tel:5596054883" className="text-primary underline font-bold">559-605-4883</a> for a fast quote and same-day availability.
            </p>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mb-6 text-2xl font-bold shadow-lg">
              <Clock className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold font-heading mb-3">Step 2 — We Arrive On Time</h3>
            <p className="text-gray-300 leading-relaxed">
              Our team texts ahead and handles all the lifting, loading, and clean-up.
            </p>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mb-6 text-2xl font-bold shadow-lg">
              <Truck className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold font-heading mb-3">Step 3 — We Haul It Away</h3>
            <p className="text-gray-300 leading-relaxed">
              We responsibly dispose of, recycle, or donate items whenever possible.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
