import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Users, BarChart3, TrendingUp, ShieldCheck, PlayCircle, Zap } from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer, Tooltip, Cell } from 'recharts';

const chartData = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 550 },
  { name: 'Apr', value: 450 },
  { name: 'May', value: 700 },
];

const AnimatedCounter = ({ value, prefix = '', suffix = '' }: { value: string, prefix?: string, suffix?: string }) => {
  return (
    <span className="font-bold text-3xl md:text-4xl tracking-tight text-primary-950 dark:text-white">
      {prefix}{value}{suffix}
    </span>
  );
};

export const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  
  const yBg = useTransform(scrollY, [0, 1000], [0, 300]);
  const yContent = useTransform(scrollY, [0, 500], [0, 100]);
  const opacityContent = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section id="product" className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-visible">
      
      <motion.div 
        style={{ y: yContent, opacity: opacityContent }}
        className="text-center max-w-4xl mx-auto mb-20 relative z-10"
      >
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-100 dark:bg-green-900/30 border border-green-200 dark:border-green-800 text-green-800 dark:text-green-300 text-xs font-bold tracking-wide mb-8 shadow-sm"
        >
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          Your All-In-One AI SaaS Platform
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-primary-950 dark:text-white mb-8 leading-[1.05]"
        >
          Supercharge Business with <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-500 dark:from-primary-400 dark:to-accent-400">AI-Powered Automation</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Our AI SaaS platform helps teams save time, cut costs, and unlock smarter decision-making—without complexity.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button className="w-full sm:w-auto px-8 py-4 bg-accent-400 hover:bg-accent-500 text-primary-950 rounded-full font-bold transition-all hover:scale-105 hover:shadow-xl hover:shadow-accent-400/20 flex items-center justify-center gap-2">
            Start Free Trial
            <ArrowUpRight size={20} />
          </button>
          <button className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-primary-300 dark:hover:border-primary-700 hover:text-primary-700 dark:hover:text-primary-400 rounded-full font-bold transition-all hover:shadow-lg flex items-center justify-center gap-2">
            <PlayCircle size={20} />
            Book a Demo
          </button>
        </motion.div>
      </motion.div>

      {/* Bento Grid */}
      <motion.div 
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 relative z-10"
      >
        
        {/* Card 1: Tasks Automated (With Activity Stream) */}
        <div className="md:col-span-4 bg-white dark:bg-slate-900 rounded-[2rem] p-8 shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-xl dark:hover:shadow-slate-900/50 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group overflow-hidden relative">
          <div className="relative z-10">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <TrendingUp className="text-green-600 dark:text-green-400" size={24} />
            </div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-2">Daily AI Tasks Automated</p>
            <div className="flex items-end gap-3">
              <AnimatedCounter value="12,500" />
              <span className="text-xs font-bold text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30 px-2 py-1 rounded-full mb-1.5 border border-green-100 dark:border-green-800">+42%</span>
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-3 mb-4">Live Activity:</p>
            
            {/* Live List */}
            <div className="space-y-3 h-24 overflow-hidden mask-fade-bottom">
               {[1, 2, 3].map((_, i) => (
                 <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.5, repeat: Infinity, repeatDelay: 3, duration: 1 }}
                    className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-300"
                 >
                    <div className="w-1.5 h-1.5 rounded-full bg-accent-400"></div>
                    <span>Optimized marketing campaign...</span>
                    <span className="text-slate-400 ml-auto">Just now</span>
                 </motion.div>
               ))}
            </div>
          </div>
        </div>

        {/* Card 2: Sales Analysis (Chart) */}
        <div className="md:col-span-5 bg-white dark:bg-slate-900 rounded-[2rem] p-8 shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-xl dark:hover:shadow-slate-900/50 transition-all duration-300 hover:-translate-y-1">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Sales Analysis</p>
              <h3 className="text-3xl font-bold text-primary-950 dark:text-white mt-1">$480,000</h3>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">July 2024</p>
            </div>
            <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center">
              <BarChart3 size={20} className="text-slate-400 dark:text-slate-500" />
            </div>
          </div>
          <div className="h-32 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', backgroundColor: '#fff' }}
                  cursor={{fill: 'rgba(255,255,255,0.1)'}}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 4 ? '#1f4a2e' : '#dcfce7'} className="dark:fill-primary-500 dark:opacity-80" />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Card 3: Global Users (Dark) */}
        <div className="md:col-span-3 bg-primary-950 dark:bg-black rounded-[2rem] p-8 shadow-xl text-white flex flex-col justify-between relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
          <div className="absolute top-0 right-0 w-40 h-40 bg-accent-400/20 rounded-full blur-3xl -mr-10 -mt-10 animate-pulse"></div>
          <div className="relative z-10">
            <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-180 transition-transform duration-500 border border-white/10">
              <Users className="text-accent-400" size={24} />
            </div>
            <p className="text-accent-200 text-sm font-medium mb-1">Global Users</p>
            <h3 className="text-4xl font-bold text-white mb-2">150K+</h3>
            <p className="text-xs text-white/50">Across 40+ countries</p>
          </div>
          
          <div className="mt-6 flex -space-x-3 overflow-hidden pl-1">
             {[1,2,3,4].map(i => (
               <img key={i} className="inline-block h-8 w-8 rounded-full ring-2 ring-primary-950 dark:ring-black" src={`https://picsum.photos/30/30?random=${i}`} alt=""/>
             ))}
          </div>
        </div>

        {/* Card 4: Cost Savings */}
        <div className="md:col-span-4 bg-white dark:bg-slate-900 rounded-[2rem] p-8 shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-xl dark:hover:shadow-slate-900/50 transition-all duration-300 hover:-translate-y-1">
           <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-2xl flex items-center justify-center mb-6">
            <span className="text-green-700 dark:text-green-400 font-bold text-xl">$</span>
          </div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-2">Cost Savings Generated</p>
          <AnimatedCounter value="$480,000" />
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-3">AI optimization reducing expenses</p>
        </div>

        {/* Card 5: Trust Bar */}
        <div className="md:col-span-5 bg-white dark:bg-slate-900 rounded-[2rem] p-8 shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col justify-center items-center hover:shadow-xl dark:hover:shadow-slate-900/50 transition-all duration-300 hover:-translate-y-1">
           <div className="flex items-center justify-between w-full px-2 mb-6">
              <div className="text-center">
                 <h4 className="text-2xl font-bold text-primary-950 dark:text-white">500+</h4>
                 <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold mt-1">Companies</p>
              </div>
              <div className="h-10 w-px bg-slate-100 dark:bg-slate-800"></div>
              <div className="text-center">
                 <h4 className="text-2xl font-bold text-primary-950 dark:text-white">99.9%</h4>
                 <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold mt-1">Uptime</p>
              </div>
              <div className="h-10 w-px bg-slate-100 dark:bg-slate-800"></div>
              <div className="text-center">
                 <h4 className="text-2xl font-bold text-primary-950 dark:text-white">50M+</h4>
                 <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold mt-1">Tasks</p>
              </div>
           </div>
           <div className="flex items-center gap-1.5 text-xs font-bold text-primary-700 dark:text-primary-300 bg-primary-50 dark:bg-primary-900/30 px-4 py-2 rounded-full border border-primary-100 dark:border-primary-800">
              <ShieldCheck size={14} /> Trusted by market leaders
           </div>
        </div>

         {/* Card 6: Predictions */}
         <div className="md:col-span-3 bg-white dark:bg-slate-900 rounded-[2rem] p-8 shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-xl dark:hover:shadow-slate-900/50 transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
           <div className="mb-6 relative z-10">
              <div className="flex justify-between items-start">
                 <Zap className="text-accent-500 mb-2" size={28} />
                 <span className="text-[10px] bg-accent-100 text-accent-700 px-2 py-0.5 rounded font-bold">New</span>
              </div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">AI Predictions</p>
           </div>
           <h3 className="text-5xl font-bold text-primary-950 dark:text-white mb-4 relative z-10">98%</h3>
           <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 mb-3 overflow-hidden relative z-10">
             <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: '98%' }}
              transition={{ duration: 1, delay: 0.5 }}
              className="bg-primary-600 dark:bg-primary-500 h-2 rounded-full"
            ></motion.div>
           </div>
           <p className="text-xs text-slate-400 dark:text-slate-500 relative z-10">Validated accuracy</p>
        </div>

      </motion.div>
    </section>
  );
};