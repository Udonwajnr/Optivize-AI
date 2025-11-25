import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl font-bold text-primary-950 dark:text-white mb-6"
            >
              Get in touch with our team
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-slate-600 dark:text-slate-400 text-lg mb-12"
            >
              Have questions about our enterprise solutions? We're here to help you scale your AI operations.
            </motion.p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary-50 dark:bg-slate-800 rounded-lg text-primary-600 dark:text-primary-400">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-primary-950 dark:text-white mb-1">Email us</h3>
                  <p className="text-slate-600 dark:text-slate-400">support@optivize.ai</p>
                  <p className="text-slate-600 dark:text-slate-400">sales@optivize.ai</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary-50 dark:bg-slate-800 rounded-lg text-primary-600 dark:text-primary-400">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-primary-950 dark:text-white mb-1">Visit us</h3>
                  <p className="text-slate-600 dark:text-slate-400">123 AI Boulevard, Suite 500</p>
                  <p className="text-slate-600 dark:text-slate-400">San Francisco, CA 94107</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary-50 dark:bg-slate-800 rounded-lg text-primary-600 dark:text-primary-400">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-primary-950 dark:text-white mb-1">Call us</h3>
                  <p className="text-slate-600 dark:text-slate-400">+1 (555) 123-4567</p>
                  <p className="text-slate-500 text-sm">Mon-Fri from 8am to 5pm PST</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-slate-50 dark:bg-slate-800 rounded-3xl p-8 md:p-10 shadow-lg border border-slate-100 dark:border-slate-700"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-primary-950 dark:text-white">First Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-accent-400 outline-none transition-all dark:text-white" placeholder="Jane" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-primary-950 dark:text-white">Last Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-accent-400 outline-none transition-all dark:text-white" placeholder="Doe" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-semibold text-primary-950 dark:text-white">Email</label>
                <input type="email" className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-accent-400 outline-none transition-all dark:text-white" placeholder="jane@company.com" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-primary-950 dark:text-white">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-accent-400 outline-none transition-all dark:text-white resize-none" placeholder="Tell us about your project..."></textarea>
              </div>

              <button type="submit" className="w-full py-4 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-primary-600/30">
                Send Message
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
