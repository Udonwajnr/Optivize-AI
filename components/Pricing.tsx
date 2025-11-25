import React from 'react';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

const plans = [
  {
    name: 'Starter Plan',
    price: '$0',
    period: '/mo',
    description: 'Access to basic AI tools.',
    features: ['1 integration', 'Community support', 'Limited task runs per month', 'Basic analytics dashboard'],
    cta: 'Start Free Trial',
    highlight: false
  },
  {
    name: 'Pro',
    price: '$49',
    period: '/mo',
    description: 'Unlimited tasks & workflows.',
    features: ['Advanced AI features', 'Priority email support', 'Up to 10 integrations', 'Customizable dashboards'],
    cta: 'Upgrade to Pro',
    highlight: true,
    tag: 'Most Popular'
  },
  {
    name: 'Enterprise',
    price: '$99',
    period: '/mo',
    description: 'Tailored AI solutions.',
    features: ['Unlimited integrations', 'Dedicated success manager', '24/7 premium support', 'Custom security setup'],
    cta: 'Talk to Sales',
    highlight: false
  }
];

export const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-slate-50 dark:bg-slate-950 relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary-950 dark:text-white mb-4">Simple, Transparent Pricing</h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg">Choose the plan that fits your team—no hidden fees, cancel anytime.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {plans.map((plan, idx) => (
            <motion.div 
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ 
                y: -15,
                scale: 1.03,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
              }}
              className={`rounded-[2rem] p-8 transition-all duration-300 relative group ${
                plan.highlight 
                  ? 'bg-primary-950 dark:bg-slate-800 text-white shadow-2xl ring-4 ring-accent-400/20 z-10' 
                  : 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-lg border border-slate-100 dark:border-slate-800 hover:border-accent-400/50'
              }`}
            >
              {/* Card Glow Effect on Hover */}
              {!plan.highlight && (
                 <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-tr from-accent-400/0 via-accent-400/0 to-accent-400/0 group-hover:via-accent-400/5 group-hover:to-accent-400/10 transition-all duration-500 pointer-events-none"></div>
              )}

              <div className="flex justify-between items-start mb-4 relative z-10">
                <div>
                  <h3 className={`text-lg font-semibold ${plan.highlight ? 'text-white' : 'text-primary-950 dark:text-white'}`}>{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mt-2">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className={`text-sm ${plan.highlight ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'}`}>{plan.period}</span>
                  </div>
                </div>
                {plan.highlight && (
                  <span className="bg-accent-400 text-primary-950 text-xs font-bold px-3 py-1 rounded-full shadow-lg shadow-accent-400/20">
                    {plan.tag}
                  </span>
                )}
              </div>
              
              <p className={`text-sm mb-8 relative z-10 ${plan.highlight ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'}`}>{plan.description}</p>

              <ul className="space-y-4 mb-8 relative z-10">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className={`p-1 rounded-full ${plan.highlight ? 'bg-primary-800 dark:bg-slate-700 text-accent-400' : 'bg-green-100 dark:bg-green-900/50 text-green-600 dark:text-green-400'}`}>
                      <Check size={12} strokeWidth={3} />
                    </div>
                    <span className={`text-sm font-medium ${plan.highlight ? 'text-slate-200' : 'text-slate-600 dark:text-slate-300'}`}>{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-xl font-bold transition-all relative z-10 ${
                plan.highlight 
                  ? 'bg-accent-400 text-primary-950 hover:bg-accent-500 shadow-lg shadow-accent-400/20 hover:shadow-accent-400/40' 
                  : 'bg-slate-50 dark:bg-slate-800 text-primary-950 dark:text-white border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 hover:border-slate-300 hover:scale-[1.02] active:scale-95'
              }`}>
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
