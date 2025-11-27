
import React from 'react';
import { Button } from './Button';

export const CtaBlock: React.FC = () => {
  return (
    <section className="w-full bg-white py-6 border-b border-gray-100 shadow-sm sticky top-0 z-40">
      <div className="container mx-auto px-4 flex justify-center">
        <div className="w-full max-w-md">
            <Button text="Call Now for Instant Quote" fullWidth />
        </div>
      </div>
    </section>
  );
};
