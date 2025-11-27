
import React from 'react';
import { Home, Building2, Hammer } from 'lucide-react';

export const Services: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary text-center mb-12">
          Our Junk Removal Services
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Residential */}
          <div className="bg-gray-50 p-8 rounded-xl text-center hover:shadow-lg transition-shadow duration-300 border border-gray-100">
            <div className="flex justify-center mb-6">
              <div className="bg-orange-100 p-4 rounded-full">
                <Home className="w-10 h-10 text-primary" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-secondary mb-4 font-heading">Residential Junk Removal</h3>
            <p className="text-gray-600 leading-relaxed">
              Furniture, appliances, mattresses, yard waste, garage cleanouts.
            </p>
          </div>

          {/* Commercial */}
          <div className="bg-gray-50 p-8 rounded-xl text-center hover:shadow-lg transition-shadow duration-300 border border-gray-100">
            <div className="flex justify-center mb-6">
              <div className="bg-orange-100 p-4 rounded-full">
                <Building2 className="w-10 h-10 text-primary" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-secondary mb-4 font-heading">Commercial Junk Removal</h3>
            <p className="text-gray-600 leading-relaxed">
              Offices, property management cleanouts, storage units, retail waste.
            </p>
          </div>

          {/* Heavy & Specialty */}
          <div className="bg-gray-50 p-8 rounded-xl text-center hover:shadow-lg transition-shadow duration-300 border border-gray-100">
            <div className="flex justify-center mb-6">
              <div className="bg-orange-100 p-4 rounded-full">
                <Hammer className="w-10 h-10 text-primary" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-secondary mb-4 font-heading">Heavy & Specialty Items</h3>
            <p className="text-gray-600 leading-relaxed">
              Construction debris, hot tubs, sheds, remodeling waste, demolition haul-away.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
