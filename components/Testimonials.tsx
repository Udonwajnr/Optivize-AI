import React from 'react';
import { Star } from 'lucide-react';
import { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: "The flexibility of their pricing plans allowed us to scale",
    text: "Software for accounting firms is notoriously outdated, slow, and hard to use. Fieldguide is different – it's a more streamlined, cloud-first approach.",
    author: "Austin Arthur",
    role: "Product Designer",
    rating: 5,
    image: "https://aistudiocdn.com/images/people/1.jpg" // Using placeholder or generic avatar
  },
  {
    id: 2,
    quote: "The flexibility of their pricing plans allowed us to scale",
    text: "Software for accounting firms is notoriously outdated, slow, and hard to use. Fieldguide is different – it's a more streamlined, cloud-first approach.",
    author: "Austin Arthur",
    role: "Product Designer",
    rating: 5,
    image: "https://aistudiocdn.com/images/people/2.jpg"
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary-950 dark:text-white mb-4">
            See How Teams Are Scaling with AI
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            From startups to enterprises, discover how our AI platform delivers measurable results across industries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t) => (
            <div 
              key={t.id} 
              className="bg-primary-50 dark:bg-slate-800 rounded-[2rem] p-8 md:p-12 relative overflow-hidden group hover:shadow-xl dark:hover:shadow-slate-900/50 transition-all duration-300 border border-primary-100 dark:border-slate-700"
            >
              {/* Decorative Quote Mark */}
              <div className="absolute top-8 right-8 text-primary-200/50 dark:text-slate-700/50 group-hover:text-primary-200 dark:group-hover:text-slate-600 transition-colors">
                <svg width="64" height="64" viewBox="0 0 64 64" fill="currentColor">
                  <path d="M18.6667 34.6667H10.6667V24H18.6667V34.6667ZM18.6667 18.6667H10.6667C7.72 18.6667 5.33334 21.0533 5.33334 24V37.3333C5.33334 38.8 6.53334 40 8 40H13.3333L10.6667 45.3333H16L21.3333 34.6667V21.3333C21.3333 19.8667 20.1333 18.6667 18.6667 18.6667ZM50.6667 34.6667H42.6667V24H50.6667V34.6667ZM50.6667 18.6667H42.6667C39.72 18.6667 37.3333 21.0533 37.3333 24V37.3333C37.3333 38.8 38.5333 40 40 40H45.3333L42.6667 45.3333H48L53.3333 34.6667V21.3333C53.3333 19.8667 52.1333 18.6667 50.6667 18.6667Z" />
                </svg>
              </div>

              <h3 className="text-xl md:text-2xl font-bold text-primary-950 dark:text-white mb-6 relative z-10 leading-snug">
                {t.quote}
              </h3>
              
              <p className="text-slate-600 dark:text-slate-300 mb-8 relative z-10 leading-relaxed">
                {t.text}
              </p>

              <div className="flex items-center gap-4 relative z-10">
                <img 
                  src={t.image} 
                  alt={t.author} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-white dark:border-slate-700 shadow-md"
                />
                <div>
                  <div className="font-bold text-primary-950 dark:text-white">{t.author}</div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">{t.role}</div>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-accent-500 text-accent-500" />
                  ))}
                </div>
              </div>
              
              <div className="absolute bottom-6 right-6 text-6xl font-bold text-primary-950/5 dark:text-white/5 select-none">
                  5x
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};