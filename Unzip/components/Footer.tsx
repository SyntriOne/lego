
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="container mx-auto px-4 text-center">
        <h3 className="text-white text-2xl font-heading font-bold mb-4">Junk Hauling Fresno</h3>
        <p className="mb-2">Fast, affordable junk removal in Fresno, CA.</p>
        <p className="mb-2">
          <a href="tel:5596054883" className="hover:text-primary transition-colors">
            Phone: 559-605-4883
          </a>
        </p>
        <p className="mb-8">Hours: 7AM – 7PM, 7 Days a Week</p>
        
        <div className="border-t border-gray-800 pt-8 text-sm">
          <p>&copy; 2025 Junk Hauling Fresno</p>
        </div>
      </div>
    </footer>
  );
};
