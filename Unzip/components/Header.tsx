
import React, { useState, useEffect } from 'react';
import { Truck } from 'lucide-react';

export const Header: React.FC = () => {
  // 1. DEFAULT STOCK PHOTO: High-quality image of junk/moving truck.
  // This loads immediately to prevent a blank/gray screen.
  const STOCK_PHOTO = "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=2070&auto=format&fit=crop";

  // 2. LOCAL FILE OVERRIDE:
  // If you drop 'hero.png' into your public folder, it will replace the stock photo.
  const LOCAL_FILE = "/hero.png";

  const [imgSrc, setImgSrc] = useState(STOCK_PHOTO);

  useEffect(() => {
    const img = new Image();
    img.src = LOCAL_FILE;
    img.onload = () => {
      setImgSrc(LOCAL_FILE);
    };
  }, []);

  return (
    <header className="relative w-full h-[400px] md:h-[500px] bg-gray-900 overflow-hidden border-b-4 border-primary">
      
      {/* --- BRANDED LOGO INTEGRATION --- 
          Placed in the corner to brand the image without obstructing the view. */}
      <div className="absolute top-6 left-6 z-30 flex items-center gap-3 bg-white/95 backdrop-blur-md py-3 px-5 rounded-lg shadow-2xl border-l-4 border-primary transform transition-transform hover:scale-105 duration-300">
        <div className="bg-primary p-2 rounded-full shadow-inner">
          <Truck className="w-6 h-6 text-white" />
        </div>
        <div className="flex flex-col justify-center">
          <span className="font-heading font-black text-secondary text-lg leading-none tracking-tight">
            Junk Hauling <span className="text-primary">Fresno</span>
          </span>
        </div>
      </div>

      {/* --- BACKGROUND IMAGE --- */}
      <div className="absolute inset-0 w-full h-full bg-gray-800">
        <img 
          src={imgSrc}
          alt="Junk Hauling Fresno Service Truck" 
          className="w-full h-full object-cover object-center opacity-90"
        />
        {/* Dark Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>
      </div>

      {/* --- HERO TEXT CONTENT --- */}
      <div className="relative z-20 flex flex-col items-center justify-center h-full px-4 text-center mt-8">
        <h1 className="text-4xl md:text-6xl font-heading font-extrabold text-white mb-6 drop-shadow-2xl tracking-tight max-w-4xl">
          Junk Hauling Fresno
        </h1>
        <p className="text-xl md:text-2xl text-gray-100 font-medium max-w-2xl drop-shadow-lg leading-relaxed">
          Fast, Affordable Junk Removal in Fresno, CA
        </p>
      </div>
    </header>
  );
};
