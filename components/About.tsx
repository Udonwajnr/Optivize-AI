import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Target, Users, Lightbulb, Zap, Globe, Award, TrendingUp, Cpu, Linkedin, Twitter, ArrowRight } from 'lucide-react';

const TimelineItem = ({ year, title, description, align, index }: { year: string, title: string, description: string, align: 'left' | 'right', index: number }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true, margin: "-100px" }}
      className={`flex items-center justify-between w-full mb-16 ${align === 'left' ? 'flex-row-reverse' : ''}`}
    >
      <div className="w-5/12 hidden md:block"></div>
      
      <div className="z-20 flex items-center justify-center w-12 h-12 bg-white dark:bg-slate-800 rounded-full shadow-[0_0_20px_rgba(67,175,97,0.3)] ring-4 ring-primary-50 dark:ring-slate-900 border border-primary-500 relative shrink-0">
        <div className="w-4 h-4 bg-primary-500 rounded-full animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary-500/20 rounded-full animate-ping" />
      </div>
      
      <div className="w-full md:w-5/12 pl-4 md:pl-0">
        <motion.div 
          whileHover={{ y: -5, boxShadow: '0 20px 40px -15px rgba(0,0,0,0.1)' }}
          className={`p-8 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 relative overflow-hidden group ${align === 'left' ? 'md:text-right' : 'text-left'}`}
        >
          <div className={`absolute top-0 w-1 h-full bg-gradient-to-b from-primary-400 to-accent-400 ${align === 'left' ? 'right-0' : 'left-0'}`} />
          <span className="text-5xl font-bold text-slate-100 dark:text-slate-800 absolute top-4 right-4 -z-10 group-hover:scale-110 transition-transform duration-500 select-none">{year}</span>
          
          <span className="text-sm font-bold text-primary-600 dark:text-accent-400 tracking-wider uppercase mb-2 block">{year}</span>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">{title}</h3>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{description}</p>
        </motion.div>
      </div>
    </motion.div>
  );
};

const TeamMember = ({ name, role, image, bio }: { name: string, role: string, image: string, bio: string }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="group relative bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-800"
  >
    <div className="h-48 overflow-hidden relative">
      <div className="absolute inset-0 bg-primary-950/20 group-hover:bg-transparent transition-colors z-10"></div>
      <img src={image} alt={name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-slate-900/80 to-transparent z-10"></div>
    </div>
    <div className="p-6 relative z-20 -mt-8">
       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700">
         <h4 className="text-xl font-bold text-slate-900 dark:text-white">{name}</h4>
         <p className="text-sm font-semibold text-accent-500 mb-3">{role}</p>
         <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4">{bio}</p>
         <div className="flex gap-3">
            <a href="#" className="p-2 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 hover:text-blue-500 hover:bg-blue-50 transition-colors">
              <Twitter size={16} />
            </a>
            <a href="#" className="p-2 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 hover:text-blue-700 hover:bg-blue-50 transition-colors">
              <Linkedin size={16} />
            </a>
         </div>
       </div>
    </div>
  </motion.div>
);

export const About: React.FC = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  
  return (
    <section id="about" ref={containerRef} className="relative py-32 overflow-hidden bg-slate-50 dark:bg-slate-950">
      
      {/* Enhanced Animated SVG Background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40 dark:opacity-20">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
           <defs>
             <pattern id="neural-net" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
               <circle cx="50" cy="50" r="1.5" fill="#43af61" fillOpacity="0.4" />
               <path d="M50 50 L150 50" stroke="#43af61" strokeWidth="0.5" strokeOpacity="0.1" />
               <path d="M50 50 L50 150" stroke="#43af61" strokeWidth="0.5" strokeOpacity="0.1" />
               <path d="M50 50 L120 120" stroke="#43af61" strokeWidth="0.5" strokeOpacity="0.1" />
             </pattern>
           </defs>
           <rect width="100%" height="100%" fill="url(#neural-net)" />
           
           {/* Floating Geometric Shapes */}
           <motion.circle 
             cx="10%" cy="20%" r="300" 
             fill="url(#grid-grad)" 
             initial={{ opacity: 0 }} 
             whileInView={{ opacity: 0.1 }} 
             transition={{ duration: 2 }}
           >
              <animate attributeName="r" values="300;320;300" dur="10s" repeatCount="indefinite" />
           </motion.circle>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-32 relative">
           <motion.div 
             initial={{ opacity: 0, scale: 0.5 }}
             whileInView={{ opacity: 1, scale: 1 }}
             className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg mb-8"
           >
             <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-500"></span>
             </span>
             <span className="text-sm font-bold text-slate-600 dark:text-slate-300">About Optivize</span>
           </motion.div>

           <motion.h2 
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6 }}
             className="text-5xl md:text-7xl font-extrabold text-primary-950 dark:text-white mb-8 tracking-tight"
           >
             Architecting the <br />
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-500">Intelligence Age</span>
           </motion.h2>

           <motion.p 
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6, delay: 0.1 }}
             className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed"
           >
             We are a collective of visionaries, engineers, and data scientists obsessed with one goal: making artificial intelligence accessible, ethical, and profoundly impactful for every business.
           </motion.p>
        </div>

        {/* Floating Glass Stats */}
        <motion.div 
          style={{ y }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-40"
        >
          {[
            { label: 'Algorithms Deployed', value: '2.5M+', icon: Cpu, color: 'text-blue-500' },
            { label: 'Data Points Processed', value: '10B+', icon: TrendingUp, color: 'text-accent-500' },
            { label: 'Enterprise Partners', value: '500+', icon: Globe, color: 'text-purple-500' },
            { label: 'Industry Awards', value: '24', icon: Award, color: 'text-orange-500' },
          ].map((stat, idx) => (
            <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border border-white/20 dark:border-slate-800 p-8 rounded-3xl shadow-xl text-center group"
            >
               <div className={`mb-4 flex justify-center ${stat.color} p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl inline-block group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
                  <stat.icon size={28} />
               </div>
               <div className="text-4xl font-bold text-slate-900 dark:text-white mb-2">{stat.value}</div>
               <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Vision Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="relative rounded-[3rem] overflow-hidden bg-primary-950 dark:bg-black text-white p-12 md:p-24 mb-40 text-center"
        >
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
             <div className="absolute top-[-50%] left-[-20%] w-[140%] h-[200%] bg-gradient-to-b from-transparent via-primary-900/20 to-transparent animate-[spin_60s_linear_infinite]"></div>
             <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
          </div>
          <div className="relative z-10 max-w-4xl mx-auto">
             <div className="inline-block p-3 bg-white/10 backdrop-blur-md rounded-2xl mb-8 border border-white/10">
               <Target size={32} className="text-accent-400" />
             </div>
             <h3 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">Our Vision for 2030</h3>
             <p className="text-xl md:text-2xl text-primary-100 dark:text-slate-400 leading-relaxed font-light">
               "We envision a world where AI is not just a tool, but a collaborative partner—seamlessly integrated into the fabric of business to solve humanity's most complex challenges, from climate change to personalized healthcare."
             </p>
             <div className="mt-12 flex justify-center">
               <button className="flex items-center gap-2 text-accent-400 font-bold hover:text-white transition-colors">
                 Read our full manifesto <ArrowRight size={20} />
               </button>
             </div>
          </div>
        </motion.div>

        {/* Timeline Story */}
        <div className="relative mb-40">
           {/* Center Line */}
           <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-slate-200 via-primary-300 to-slate-200 dark:from-slate-800 dark:via-primary-900 dark:to-slate-800 rounded-full"></div>
           
           <div className="text-center mb-20 relative z-10">
              <span className="bg-slate-100 dark:bg-slate-900 px-6 py-2 rounded-full text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest border border-slate-200 dark:border-slate-800 shadow-sm">
                Our Evolution
              </span>
           </div>
           
           <div className="relative z-10 space-y-4">
              <TimelineItem 
                index={0}
                year="2019" 
                title="The Inception" 
                description="Optivize was founded in a small garage in San Francisco. A team of three engineers saw a gap in how small businesses utilized machine learning."
                align="right"
              />
              <TimelineItem 
                index={1}
                year="2021" 
                title="Rapid Growth" 
                description="After securing Series A funding led by top-tier VCs, we expanded our team to 50+ and launched our flagship predictive analytics engine."
                align="left"
              />
              <TimelineItem 
                index={2}
                year="2023" 
                title="Global Scale" 
                description="We opened our EMEA headquarters in London and reached a milestone of processing over 1 billion daily API requests."
                align="right"
              />
              <TimelineItem 
                index={3}
                year="2025" 
                title="Neural Core" 
                description="The launch of Optivize 2.0 introduces our proprietary Neural Core technology, reducing inference costs by 60% for all customers."
                align="left"
              />
           </div>
        </div>

        {/* Cultural Values */}
        <div className="mb-40">
           <h3 className="text-4xl font-bold text-center text-slate-900 dark:text-white mb-20">The DNA of Optivize</h3>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: 'Relentless Curiosity', desc: 'We ask "why" until we hit bedrock.', icon: Lightbulb, color: 'from-orange-400 to-pink-500' },
                { title: 'Radical Transparency', desc: 'Trust is built on open code and open culture.', icon: Users, color: 'from-blue-400 to-cyan-500' },
                { title: 'Impact Driven', desc: 'We measure success by value created, not hours worked.', icon: Zap, color: 'from-accent-400 to-emerald-500' }
              ].map((val, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -10 }}
                  className="bg-white dark:bg-slate-900 rounded-[2rem] p-10 shadow-xl border border-slate-100 dark:border-slate-800 relative overflow-hidden group"
                >
                   <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${val.color} opacity-10 rounded-bl-[100px] transition-all duration-500 group-hover:scale-150 group-hover:opacity-20`}></div>
                   <div className={`w-14 h-14 bg-gradient-to-br ${val.color} rounded-2xl mb-8 flex items-center justify-center text-white shadow-lg transform group-hover:rotate-12 transition-transform`}>
                      <val.icon size={28} />
                   </div>
                   <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">{val.title}</h4>
                   <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{val.desc}</p>
                </motion.div>
              ))}
           </div>
        </div>

        {/* Team Section */}
        <div className="relative">
          <div className="text-center mb-20">
            <h3 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">Meet the Visionaries</h3>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">The brilliant minds behind the algorithms, dedicated to building a smarter future.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
             <TeamMember 
               name="Dr. Elena Rostova"
               role="Chief Executive Officer"
               image="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
               bio="Former VP of AI at TechGiant. Elena leads with a vision for ethical AI implementation."
             />
             <TeamMember 
               name="Marcus Chen"
               role="CTO & Co-Founder"
               image="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
               bio="Architect of the Neural Core engine. Marcus holds 12 patents in distributed computing."
             />
             <TeamMember 
               name="Sarah Jenkins"
               role="Head of Product"
               image="https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
               bio="Obsessed with user experience, Sarah ensures our complex tech feels simple."
             />
             <TeamMember 
               name="David Okafor"
               role="VP of Engineering"
               image="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
               bio="Building scalable systems that power 10B+ daily predictions without breaking a sweat."
             />
          </div>
        </div>

      </div>
    </section>
  );
};