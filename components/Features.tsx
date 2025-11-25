import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ShoppingCart, PieChart as PieIcon, Stethoscope, Search, Bell, Menu, Home, Settings, User, Download, ChevronDown, Eye, EyeOff } from 'lucide-react';
import { 
  LineChart, Line, PieChart, Pie, ScatterChart, Scatter,
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, Legend
} from 'recharts';
import { Logo } from './Logo';

const features = [
  {
    id: 'retail',
    label: 'Retail',
    icon: ShoppingCart,
    title: 'Personalized customer experiences.',
    description: 'Use AI to analyze shopping patterns and deliver hyper-personalized product recommendations in real-time.',
    color: 'bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400',
  },
  {
    id: 'finance',
    label: 'Finance',
    icon: PieIcon,
    title: 'Fraud detection & smart predictions.',
    description: 'Secure transactions with military-grade AI monitoring and forecast market trends with 99% accuracy.',
    color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
  },
  {
    id: 'healthcare',
    label: 'Healthcare',
    icon: Stethoscope,
    title: 'Faster diagnosis & workflow efficiency.',
    description: 'Automate patient scheduling and analyze medical records to assist doctors in making faster, data-driven decisions.',
    color: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400',
  }
];

// Enhanced Data Sets
const trendData = [
  { name: 'Mon', tasks: 2400, efficiency: 85 },
  { name: 'Tue', tasks: 1398, efficiency: 82 },
  { name: 'Wed', tasks: 9800, efficiency: 90 },
  { name: 'Thu', tasks: 3908, efficiency: 88 },
  { name: 'Fri', tasks: 4800, efficiency: 95 },
  { name: 'Sat', tasks: 3800, efficiency: 92 },
  { name: 'Sun', tasks: 4300, efficiency: 94 },
];

const distributionData = [
  { name: 'Automated', value: 65 },
  { name: 'Manual', value: 15 },
  { name: 'Review', value: 10 },
  { name: 'Error', value: 10 },
];

const correlationData = [
  { x: 120, y: 98, z: 200 },
  { x: 150, y: 95, z: 260 },
  { x: 180, y: 99, z: 400 },
  { x: 200, y: 88, z: 500 },
  { x: 250, y: 92, z: 100 },
  { x: 300, y: 85, z: 280 },
];

const radarData = [
  { subject: 'Speed', A: 120, B: 110, fullMark: 150 },
  { subject: 'Reliability', A: 98, B: 130, fullMark: 150 },
  { subject: 'Accuracy', A: 86, B: 130, fullMark: 150 },
  { subject: 'Cost', A: 99, B: 100, fullMark: 150 },
  { subject: 'Security', A: 85, B: 90, fullMark: 150 },
  { subject: 'Scale', A: 65, B: 85, fullMark: 150 },
];

const stackedBarData = [
  { name: 'Week 1', Image: 4000, Text: 2400, Voice: 2400 },
  { name: 'Week 2', Image: 3000, Text: 1398, Voice: 2210 },
  { name: 'Week 3', Image: 2000, Text: 9800, Voice: 2290 },
  { name: 'Week 4', Image: 2780, Text: 3908, Voice: 2000 },
];

const PIE_COLORS = ['#43af61', '#a3e635', '#1f4a2e', '#cbd5e1'];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/95 dark:bg-slate-800/95 backdrop-blur-md p-4 border border-slate-200 dark:border-slate-700 shadow-2xl rounded-xl z-50 min-w-[160px]">
        {label && <p className="text-sm font-bold text-slate-800 dark:text-white mb-2 pb-2 border-b border-slate-100 dark:border-slate-700">{label}</p>}
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center justify-between gap-4 text-xs mb-1.5 last:mb-0">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full shadow-sm" style={{ backgroundColor: entry.color || entry.fill }}></div>
              <span className="text-slate-600 dark:text-slate-300 font-medium capitalize">{entry.name}</span>
            </div>
            <span className="font-bold text-slate-800 dark:text-white font-mono">
              {typeof entry.value === 'number' ? entry.value.toLocaleString() : entry.value}
              {entry.unit}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

// Utility to export CSV
const downloadCSV = (data: any[], filename: string) => {
  const headers = Object.keys(data[0]).join(',');
  const rows = data.map(obj => Object.values(obj).join(','));
  const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `${filename}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const ChartHeader = ({ title, data, filename, description }: { title: string, data: any[], filename: string, description: string }) => (
  <div className="flex justify-between items-start mb-4">
    <div>
      <h5 className="font-bold text-sm text-slate-800 dark:text-white" id={`${filename}-title`}>{title}</h5>
      <p className="sr-only" id={`${filename}-desc`}>{description}</p>
    </div>
    <div className="flex gap-2">
      <button 
        onClick={() => downloadCSV(data, filename)}
        className="text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md group"
        aria-label={`Export ${title} data as CSV`}
        title="Export CSV"
      >
        <Download size={14} />
      </button>
    </div>
  </div>
);

const CustomLegend = (props: any) => {
  const { payload, onClick, hiddenSeries } = props;
  return (
    <div className="flex flex-wrap justify-center gap-4 mt-2">
      {payload.map((entry: any, index: number) => {
        const isHidden = hiddenSeries[entry.dataKey];
        return (
          <div 
            key={`item-${index}`}
            onClick={() => onClick(entry)}
            className={`flex items-center gap-2 text-xs font-medium cursor-pointer transition-all px-3 py-1.5 rounded-full border select-none ${isHidden ? 'opacity-50 grayscale border-transparent bg-slate-100 dark:bg-slate-800 text-slate-400' : 'opacity-100 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 shadow-sm hover:shadow-md'}`}
          >
            <div 
              className="w-2.5 h-2.5 rounded-full" 
              style={{ backgroundColor: entry.color }}
            />
            {entry.value}
            {isHidden ? <EyeOff size={12} className="ml-1 text-slate-400" /> : <Eye size={12} className="ml-1 text-slate-400" />}
          </div>
        );
      })}
    </div>
  );
}

const DashboardPreview = ({ activeTab }: { activeTab: typeof features[0] }) => {
  // State for Chart Visibility Toggles
  const [hiddenSeries, setHiddenSeries] = useState<Record<string, boolean>>({
    tasks: false,
    efficiency: false,
    A: false,
    B: false,
    Image: false,
    Text: false,
    Voice: false
  });

  const toggleSeries = useCallback((e: any) => {
    const { dataKey } = e;
    setHiddenSeries(prev => ({ ...prev, [dataKey]: !prev[dataKey] }));
  }, []);

  return (
    <div className="w-full h-full bg-slate-50 dark:bg-slate-950 flex flex-col overflow-hidden text-slate-800 font-sans transition-colors duration-300">
      {/* Premium Glass Header */}
      <div className="h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-6 shrink-0 z-20 sticky top-0">
        <div className="flex items-center gap-4">
           <Menu size={20} className="text-slate-400 cursor-pointer hover:text-slate-600 dark:hover:text-slate-200 transition-colors" />
           <div className="flex items-center gap-2">
             <Logo className="w-6 h-6" isDark={false} />
             <div className="font-bold text-primary-950 dark:text-white tracking-tight text-lg">Optivize<span className="text-accent-500">.</span></div>
           </div>
        </div>
        <div className="flex items-center gap-5">
           <div className="relative hidden sm:block group">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-accent-500 transition-colors" />
              <input type="text" placeholder="Search analytics..." className="pl-9 pr-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-full text-xs outline-none focus:ring-2 ring-accent-400/50 w-48 transition-all dark:text-slate-200 border border-transparent focus:border-accent-400/30 placeholder:text-slate-400" />
           </div>
           <div className="relative cursor-pointer">
             <Bell size={20} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200" />
             <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
           </div>
           <div className="flex items-center gap-2 cursor-pointer pl-2 border-l border-slate-200 dark:border-slate-800">
             <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-primary-500/20">
               TK
             </div>
             <ChevronDown size={14} className="text-slate-400" />
           </div>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-20 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm border-r border-slate-200 dark:border-slate-800 flex flex-col items-center py-8 gap-8 hidden sm:flex shrink-0 z-10">
           <div className="p-3 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-xl shadow-sm cursor-pointer" role="button" aria-label="Home"><Home size={22} /></div>
           <div className="p-3 text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl cursor-pointer transition-all" role="button" aria-label="Analytics"><PieIcon size={22} /></div>
           <div className="p-3 text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl cursor-pointer transition-all" role="button" aria-label="Profile"><User size={22} /></div>
           <div className="mt-auto p-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 cursor-pointer transition-colors" role="button" aria-label="Settings"><Settings size={22} /></div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 p-6 md:p-8 overflow-y-auto relative custom-scrollbar bg-slate-50/50 dark:bg-slate-950/50" tabIndex={0}>
           <div className="flex justify-between items-end mb-8">
              <div>
                <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">Overview</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400">Welcome back, here is your {activeTab.label} performance summary.</p>
              </div>
              <div className="flex gap-3">
                 <button className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-sm">
                   Last 7 Days
                 </button>
                 <button className="px-4 py-2 bg-primary-600 text-white rounded-lg text-xs font-semibold hover:bg-primary-700 transition-colors shadow-lg shadow-primary-600/20">
                   Generate Report
                 </button>
              </div>
           </div>

           {/* KPI Cards */}
           <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              {[
                { label: 'Total Savings', value: '$12,450', bar: true, trend: '+12%' },
                { label: 'Efficiency Score', value: '94.2%', sub: '↑ 4.5% vs last week', subColor: 'text-green-500' },
                { label: 'Tasks Automated', value: '840k', sub: 'Daily Average' },
                { label: 'Error Rate', value: '0.01%', sub: 'All time low', subColor: 'text-green-500' }
              ].map((stat, i) => (
                <div key={i} className="bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-slate-800 hover:shadow-lg transition-all hover:-translate-y-1">
                   <div className="flex justify-between items-start mb-2">
                     <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">{stat.label}</div>
                     {stat.trend && <span className="text-[10px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded font-bold">{stat.trend}</span>}
                   </div>
                   <div className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-white mb-2">{stat.value}</div>
                   {stat.bar ? (
                     <div className="mt-auto h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-accent-400 to-primary-500 w-3/4 rounded-full"></div>
                     </div>
                   ) : (
                     <div className={`text-xs font-medium ${stat.subColor || 'text-slate-400'}`}>{stat.sub}</div>
                   )}
                </div>
              ))}
           </div>

           {/* Charts Grid */}
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-6">
              
              {/* 1. Main Trend Chart (Line) */}
              <div 
                className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 h-[400px] hover:shadow-xl transition-shadow"
                role="region" 
                aria-labelledby="trend-title"
              >
                 <ChartHeader 
                    title="Performance Trends" 
                    data={trendData} 
                    filename="performance_trends" 
                    description="Line chart showing weekly tasks completed versus efficiency rate."
                 />
                 <ResponsiveContainer width="100%" height="85%">
                    <LineChart data={trendData} margin={{ top: 5, right: 20, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#43af61" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#43af61" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" className="dark:stroke-slate-800" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 500}} dy={10} />
                      <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} />
                      <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} unit="%" />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend 
                        content={<CustomLegend onClick={toggleSeries} hiddenSeries={hiddenSeries} />}
                        verticalAlign="top" 
                        height={36} 
                      />
                      <Line 
                        yAxisId="left" 
                        type="monotone" 
                        dataKey="tasks" 
                        name="Tasks" 
                        stroke="#43af61" 
                        strokeWidth={3} 
                        dot={{r: 4, fill: '#43af61', strokeWidth: 2, stroke: '#fff'}} 
                        activeDot={{r: 6, strokeWidth: 0}}
                        hide={hiddenSeries['tasks']}
                      />
                      <Line 
                        yAxisId="right" 
                        type="monotone" 
                        dataKey="efficiency" 
                        name="Efficiency" 
                        stroke="#a3e635" 
                        strokeWidth={3} 
                        dot={{r: 4, fill: '#a3e635', strokeWidth: 2, stroke: '#fff'}} 
                        activeDot={{r: 6, strokeWidth: 0}} 
                        hide={hiddenSeries['efficiency']}
                      />
                    </LineChart>
                 </ResponsiveContainer>
              </div>

              {/* 2. Component Contributions (Stacked Bar) */}
              <div 
                className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 h-[380px] hover:shadow-xl transition-shadow"
                role="region" 
                aria-labelledby="stacked-title"
              >
                 <ChartHeader 
                    title="Workload Distribution" 
                    data={stackedBarData} 
                    filename="workload_distribution" 
                    description="Stacked bar chart displaying the breakdown of AI workload by type over four weeks."
                 />
                 <ResponsiveContainer width="100%" height="85%">
                    <BarChart data={stackedBarData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" className="dark:stroke-slate-800" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} />
                      <Tooltip cursor={{fill: 'rgba(0,0,0,0.05)'}} content={<CustomTooltip />} />
                      <Legend content={<CustomLegend onClick={toggleSeries} hiddenSeries={hiddenSeries} />} />
                      <Bar dataKey="Image" stackId="a" fill="#1f4a2e" radius={[0,0,0,0]} hide={hiddenSeries['Image']} />
                      <Bar dataKey="Text" stackId="a" fill="#43af61" radius={[0,0,0,0]} hide={hiddenSeries['Text']} />
                      <Bar dataKey="Voice" stackId="a" fill="#a3e635" radius={[4,4,0,0]} hide={hiddenSeries['Voice']} />
                    </BarChart>
                 </ResponsiveContainer>
              </div>

              {/* 3. Multi-variable Comparison (Radar) */}
              <div 
                className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 h-[380px] hover:shadow-xl transition-shadow"
                role="region" 
                aria-labelledby="radar-title"
              >
                 <ChartHeader 
                    title="Model Metrics" 
                    data={radarData} 
                    filename="model_metrics" 
                    description="Radar chart comparing Speed, Reliability, Accuracy, Cost, Security, and Scale."
                 />
                 <ResponsiveContainer width="100%" height="85%">
                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                      <PolarGrid stroke="#e2e8f0" className="dark:stroke-slate-700" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 600 }} />
                      <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                      <Radar name="Current Model" dataKey="A" stroke="#43af61" strokeWidth={2} fill="#43af61" fillOpacity={0.2} hide={hiddenSeries['A']} />
                      <Radar name="Benchmark" dataKey="B" stroke="#a3e635" strokeWidth={2} fill="#a3e635" fillOpacity={0.2} hide={hiddenSeries['B']} />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend content={<CustomLegend onClick={toggleSeries} hiddenSeries={hiddenSeries} />} />
                    </RadarChart>
                 </ResponsiveContainer>
              </div>

              {/* 4. Task Distribution (Pie) */}
              <div 
                className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 h-[320px] hover:shadow-xl transition-shadow"
                role="region" 
                aria-labelledby="pie-title"
              >
                 <ChartHeader 
                    title="Task Outcome" 
                    data={distributionData} 
                    filename="task_outcome" 
                    description="Pie chart showing the percentage distribution of task outcomes."
                 />
                 <ResponsiveContainer width="100%" height="85%">
                    <PieChart>
                      <Pie
                        data={distributionData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                      >
                        {distributionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip content={<CustomTooltip />} />
                      <Legend verticalAlign="bottom" height={36} iconType="circle" iconSize={8} formatter={(value) => <span className="text-xs text-slate-500 dark:text-slate-400 ml-1">{value}</span>} />
                    </PieChart>
                 </ResponsiveContainer>
              </div>

              {/* 5. Speed vs Accuracy (Scatter) */}
              <div 
                className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 h-[300px] hover:shadow-xl transition-shadow"
                role="region" 
                aria-labelledby="scatter-title"
              >
                 <ChartHeader 
                    title="Speed vs. Accuracy Analysis" 
                    data={correlationData} 
                    filename="speed_vs_accuracy" 
                    description="Scatter plot correlating processing speed with accuracy."
                 />
                 <ResponsiveContainer width="100%" height="85%">
                    <ScatterChart margin={{ top: 10, right: 10, bottom: 10, left: -10 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" className="dark:stroke-slate-800" />
                      <XAxis type="number" dataKey="x" name="Speed" unit="ms" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
                      <YAxis type="number" dataKey="y" name="Accuracy" unit="%" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} domain={[80, 100]} />
                      <Tooltip cursor={{ strokeDasharray: '3 3' }} content={<CustomTooltip />} />
                      <Legend />
                      <Scatter name="Data Points" data={correlationData} fill="#43af61">
                        {correlationData.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={entry.y < 90 ? '#ef4444' : '#43af61'} />
                        ))}
                      </Scatter>
                    </ScatterChart>
                 </ResponsiveContainer>
              </div>

           </div>
        </div>
      </div>
    </div>
  );
};

export const Features: React.FC = () => {
  const [activeTab, setActiveTab] = useState(features[0]);

  return (
    <section id="features" className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary-950 dark:text-white mb-6">Transforming Every Industry <br/>with Smarter AI Solutions</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl text-lg">From retail to healthcare, our AI adapts to diverse industries—helping businesses scale smarter, faster, and with precision.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Tabs */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {features.map((feature) => (
              <div 
                key={feature.id}
                onClick={() => setActiveTab(feature)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setActiveTab(feature); }}
                tabIndex={0}
                role="button"
                aria-pressed={activeTab.id === feature.id}
                className={`cursor-pointer p-8 rounded-3xl transition-all duration-300 border ${
                  activeTab.id === feature.id 
                    ? 'bg-white dark:bg-slate-800 shadow-2xl border-primary-100 dark:border-slate-700 scale-[1.03] relative z-10' 
                    : 'bg-slate-50 dark:bg-slate-800/50 border-transparent hover:bg-white dark:hover:bg-slate-800 hover:shadow-lg'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-2xl ${feature.color}`}>
                      <feature.icon size={24} />
                    </div>
                    <span className={`font-bold text-lg ${activeTab.id === feature.id ? 'text-primary-950 dark:text-white' : 'text-slate-600 dark:text-slate-400'}`}>
                      {feature.label}
                    </span>
                  </div>
                  {activeTab.id === feature.id && (
                    <div className="w-8 h-8 rounded-full bg-accent-400 flex items-center justify-center">
                       <ArrowRight size={16} className="text-primary-950" />
                    </div>
                  )}
                </div>
                <h3 className={`text-xl font-bold mb-3 transition-colors ${activeTab.id === feature.id ? 'text-primary-900 dark:text-slate-200' : 'text-slate-500 dark:text-slate-500'}`}>
                  {feature.title}
                </h3>
                <AnimatePresence>
                  {activeTab.id === feature.id && (
                    <motion.p 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="text-slate-600 dark:text-slate-400 text-base leading-relaxed overflow-hidden"
                    >
                      {feature.description}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Right: Dashboard Preview */}
          <div className="lg:col-span-7">
            <div className="relative h-[800px] w-full bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700 p-3 lg:-mr-16 ring-8 ring-white/30 dark:ring-slate-800/30 backdrop-blur-xl">
              <div className="absolute top-0 left-0 right-0 h-full w-full bg-slate-50 dark:bg-slate-950 rounded-[2rem] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                    className="h-full w-full"
                  >
                    <DashboardPreview activeTab={activeTab} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};