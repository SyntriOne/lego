
import React from 'react';
import { Star } from 'lucide-react';

export const Reviews: React.FC = () => {
  const reviews = [
    {
      text: "They cleared our garage in under an hour. Fast and professional!",
      author: "Maria S."
    },
    {
      text: "Great communication and excellent service. Highly recommend.",
      author: "Jacob L."
    },
    {
      text: "Affordable and reliable. They even swept up after.",
      author: "Tina R."
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary text-center mb-12">
          What Customers Are Saying
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-md border border-gray-100 flex flex-col h-full">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 italic mb-6 flex-grow text-lg">“{review.text}”</p>
              <div className="mt-auto">
                <p className="font-bold text-secondary font-heading">– {review.author}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
