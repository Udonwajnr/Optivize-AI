import React from 'react';

export const CTA: React.FC = () => {
  return (
    <section id="cta" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-primary-950 dark:bg-slate-900 rounded-[2.5rem] overflow-hidden relative py-16 px-8 md:px-20 flex flex-col md:flex-row items-center justify-between gap-12 shadow-2xl">
        
        {/* Decorational Gradients */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/20 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl -ml-20 -mb-20"></div>

        <div className="relative z-10 md:w-1/2">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Automate Your Sales Analysis with AI
          </h2>
          <p className="text-primary-100 dark:text-slate-300 mb-8 text-lg">
            Authenticate, monetize & launch an advanced website on Framer. Start building your future today.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 bg-accent-400 text-primary-950 rounded-full font-bold hover:bg-accent-500 transition-colors">
              Start Free Trial
            </button>
            <button className="px-8 py-4 bg-transparent border border-primary-700 dark:border-slate-600 text-white rounded-full font-bold hover:bg-primary-900 dark:hover:bg-slate-800 transition-colors">
              Book a Demo
            </button>
          </div>
        </div>

        <div className="relative z-10 md:w-5/12">
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="flex items-center gap-4 mb-6">
                     <div className="w-12 h-12 rounded-full bg-accent-400 flex items-center justify-center font-bold text-xl text-primary-950">TK</div>
                     <div>
                        <div className="text-white font-bold">Tahsan Khan</div>
                        <div className="text-accent-400 text-sm">UI Designer • Active</div>
                     </div>
                </div>
                <div className="space-y-3">
                    <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full w-3/4 bg-accent-400"></div>
                    </div>
                    <div className="flex justify-between text-xs text-white/60">
                        <span>Status Tracker</span>
                        <span>85% Complete</span>
                    </div>
                </div>
            </div>
        </div>

      </div>
    </section>
  );
};