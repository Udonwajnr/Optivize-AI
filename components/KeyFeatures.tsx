import React from 'react';
import { Shield, Zap, Globe, Cpu, Layers, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast Processing',
    description: 'Process millions of data points in milliseconds with our optimized AI engine.',
  },
  {
    icon: Shield,
    title: 'Enterprise-Grade Security',
    description: 'SOC2 Type II certified. Your data is encrypted at rest and in transit.',
  },
  {
    icon: Globe,
    title: 'Global Infrastructure',
    description: 'Low-latency edge locations across 35 regions worldwide for maximum speed.',
  },
  {
    icon: Cpu,
    title: 'Advanced AI Models',
    description: 'Access the latest LLMs and predictive models tailored to your industry.',
  },
  {
    icon: Layers,
    title: 'Seamless Integrations',
    description: 'Connect with 100+ tools including Slack, Salesforce, and HubSpot instantly.',
  },
  {
    icon: RefreshCw,
    title: 'Real-time Sync',
    description: 'Changes reflect instantly across all your connected devices and team members.',
  },
];

export const KeyFeatures: React.FC = () => {
  return (
    <section id="solutions" className="py-24 relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold text-primary-950 dark:text-white mb-4"
          >
            Built for speed, secured for scale.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto"
          >
            Everything you need to build superior AI-powered applications without the infrastructure headaches.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl dark:hover:shadow-slate-800/50 transition-all group"
            >
              <div className="w-12 h-12 bg-primary-50 dark:bg-slate-800 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent-400 group-hover:text-primary-950 transition-colors duration-300">
                <feature.icon size={24} className="text-primary-600 dark:text-primary-400 group-hover:text-primary-950 transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-primary-950 dark:text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
