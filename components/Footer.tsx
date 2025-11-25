import React from 'react';
import { Twitter, Linkedin, Github, Instagram } from 'lucide-react';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-slate-950 pt-20 pb-10 border-t border-slate-200 dark:border-slate-800 transition-colors duration-300 relative overflow-hidden">
      {/* Subtle footer glow */}
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-accent-400/5 blur-3xl rounded-full pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
             <div className="flex items-center gap-3 mb-6">
                <Logo className="w-8 h-8" />
                <span className="text-xl font-bold text-primary-950 dark:text-white">
                  Optivize<span className="text-accent-500">.</span>
                </span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 leading-relaxed">
                Empowering businesses with intelligent automation. Join the revolution of smarter work today.
              </p>
              <div className="flex gap-4">
                  {[Twitter, Linkedin, Instagram, Github].map((Icon, i) => (
                      <a key={i} href="#" className="w-9 h-9 rounded-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-primary-950 hover:text-white dark:hover:bg-accent-400 dark:hover:text-primary-950 transition-all hover:-translate-y-1">
                          <Icon size={16} />
                      </a>
                  ))}
              </div>
          </div>

          <div>
              <h4 className="font-bold text-primary-950 dark:text-white mb-6">Product</h4>
              <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
                  <li><a href="#" className="hover:text-primary-600 dark:hover:text-accent-400 transition-colors">Features Overview</a></li>
                  <li><a href="#" className="hover:text-primary-600 dark:hover:text-accent-400 transition-colors">Pricing Plans</a></li>
                  <li><a href="#" className="hover:text-primary-600 dark:hover:text-accent-400 transition-colors">Integrations</a></li>
                  <li><a href="#" className="hover:text-primary-600 dark:hover:text-accent-400 transition-colors">Security & Compliance</a></li>
              </ul>
          </div>

          <div>
              <h4 className="font-bold text-primary-950 dark:text-white mb-6">Resources</h4>
              <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
                  <li><a href="#" className="hover:text-primary-600 dark:hover:text-accent-400 transition-colors">Blog</a></li>
                  <li><a href="#" className="hover:text-primary-600 dark:hover:text-accent-400 transition-colors">Case Studies</a></li>
                  <li><a href="#" className="hover:text-primary-600 dark:hover:text-accent-400 transition-colors">Help Center</a></li>
                  <li><a href="#" className="hover:text-primary-600 dark:hover:text-accent-400 transition-colors">API Documentation</a></li>
              </ul>
          </div>

          <div>
              <h4 className="font-bold text-primary-950 dark:text-white mb-6">Company</h4>
              <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
                  <li><a href="#" className="hover:text-primary-600 dark:hover:text-accent-400 transition-colors">About Us</a></li>
                  <li><a href="#" className="hover:text-primary-600 dark:hover:text-accent-400 transition-colors">Careers</a></li>
                  <li><a href="#" className="hover:text-primary-600 dark:hover:text-accent-400 transition-colors">Press & Media</a></li>
                  <li><a href="#" className="hover:text-primary-600 dark:hover:text-accent-400 transition-colors">Contact</a></li>
              </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-500 transition-colors">
            <p>© 2025 Optivize AI. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
                <a href="#" className="hover:text-primary-950 dark:hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-primary-950 dark:hover:text-white transition-colors">Terms & Condition</a>
            </div>
        </div>
      </div>
    </footer>
  );
};
