import React from 'react';
import { MapPin } from 'lucide-react';

export const ServiceAreas: React.FC = () => {
  const cities = [
    "Fresno",
    "Clovis",
    "Madera",
    "Sanger",
    "Selma",
    "Kerman",
    "Fowler",
    "Reedley"
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary text-center mb-12">
          Proudly Serving Fresno County
        </h2>

        <div className="flex flex-col md:flex-row gap-8 max-w-6xl mx-auto">
          {/* City List */}
          <div className="md:w-1/3 bg-gray-50 p-8 rounded-xl border border-gray-100 shadow-sm">
            <h3 className="text-xl font-bold mb-6 text-secondary flex items-center">
              <MapPin className="w-6 h-6 text-primary mr-2" />
              Our Coverage
            </h3>
            <ul className="grid grid-cols-1 gap-3">
              {cities.map((city, index) => (
                <li key={index} className="flex items-center text-gray-700 font-medium border-b border-gray-200 pb-2 last:border-0">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  {city}
                </li>
              ))}
            </ul>
          </div>

          {/* Map Embed */}
          <div className="md:w-2/3 h-[400px] rounded-xl overflow-hidden shadow-md bg-gray-100">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d102460.05366881835!2d-119.85259845707328!3d36.78539058266976!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80945de17c484a0d%3A0x7b12406449a3b811!2sFresno%2C%20CA!5e0!3m2!1sen!2sus!4v1710000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Junk Hauling Fresno Service Area Map"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};