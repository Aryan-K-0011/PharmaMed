import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { Smartphone, ShieldCheck, BarChart3, Clock, ShoppingCart, MessageSquare, Zap, Layers, ArrowRight, Check, Database, Globe, Lock, Cpu, Stethoscope, Pill } from 'lucide-react';

export const Features: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Management', 'Analytics', 'Field Work', 'Security'];

  const allFeatures = [
    {
      id: 1,
      category: 'Management',
      title: "Smart Order Management",
      desc: "Revolutionize how pharmacies place orders. Eliminate handwriting errors and phone tag with a streamlined digital ordering system that syncs directly with distributors.",
      benefits: ["Bulk ordering via CSV upload", "Real-time stock availability checks", "Automated invoice generation", "One-click reordering"],
      icon: <ShoppingCart className="w-6 h-6 text-white" />,
      color: "bg-blue-600",
      bg: "bg-blue-50"
    },
    {
      id: 2,
      category: 'Analytics',
      title: "Advanced Performance Tracking",
      desc: "Empower Medical Reps and Managers with deep insights. Our analytics engine processes daily activities to provide actionable feedback on sales targets and coverage.",
      benefits: ["Live Sales vs. Target visualization", "Doctor coverage heatmaps", "Incentive & Bonus calculator", "Regional performance comparison"],
      icon: <BarChart3 className="w-6 h-6 text-white" />,
      color: "bg-cyan-600",
      bg: "bg-cyan-50"
    },
    {
      id: 3,
      category: 'Field Work',
      title: "Intelligent Visit Scheduling",
      desc: "Maximize field efficiency with AI-driven route planning. The system suggests the optimal sequence of visits based on location, traffic, and doctor availability hours.",
      benefits: ["GPS-integrated route optimization", "Google Maps synchronization", "Automated visit check-ins", "Missed visit rescheduling"],
      icon: <Clock className="w-6 h-6 text-white" />,
      color: "bg-indigo-600",
      bg: "bg-indigo-50"
    },
    {
      id: 4,
      category: 'Field Work',
      title: "Digital e-Detailing",
      desc: "Replace heavy printed visual aids with interactive digital presentations. Engage doctors with high-definition videos, 3D drug models, and clinical study data directly on your tablet.",
      benefits: ["Interactive HTML5 presentations", "Video & Animation support", "Doctor feedback capture", "Offline presentation access"],
      icon: <Layers className="w-6 h-6 text-white" />,
      color: "bg-violet-600",
      bg: "bg-violet-50"
    },
    {
      id: 5,
      category: 'Security',
      title: "Enterprise-Grade Security",
      desc: "We understand the sensitivity of healthcare data. Our platform is built with a security-first approach, ensuring compliance with global healthcare regulations.",
      benefits: ["End-to-end AES-256 encryption", "HIPAA & GDPR compliance ready", "Role-based access control (RBAC)", "Regular automated backups"],
      icon: <ShieldCheck className="w-6 h-6 text-white" />,
      color: "bg-slate-700",
      bg: "bg-slate-100"
    },
    {
      id: 6,
      category: 'Field Work',
      title: "Mobile-First Experience",
      desc: "Designed for the road. Our native mobile app ensures MRs have a seamless experience whether they are using a high-end tablet or a budget smartphone.",
      benefits: ["Responsive design for all screen sizes", "Low battery consumption mode", "Touch-optimized interface", "Push notifications for tasks"],
      icon: <Smartphone className="w-6 h-6 text-white" />,
      color: "bg-emerald-600",
      bg: "bg-emerald-50"
    },
    {
      id: 7,
      category: 'Field Work',
      title: "Robust Offline Mode",
      desc: "Never let poor connectivity stop your work. Log visits, place orders, and present details without internet. Data syncs automatically once you are back online.",
      benefits: ["Local database storage", "Background synchronization", "Conflict resolution logic", "Full functionality in dead zones"],
      icon: <Zap className="w-6 h-6 text-white" />,
      color: "bg-amber-500",
      bg: "bg-amber-50"
    },
    {
      id: 8,
      category: 'Management',
      title: "Unified Communication Hub",
      desc: "Bridge the gap between the Head Office and the Field Force. Send announcements, assign tasks, and chat in real-time within a secure corporate environment.",
      benefits: ["Broadcast announcements", "Team chat channels", "Task assignment & tracking", "Urgent alert system"],
      icon: <MessageSquare className="w-6 h-6 text-white" />,
      color: "bg-rose-500",
      bg: "bg-rose-50"
    }
  ];

  const filteredFeatures = activeCategory === 'All' 
    ? allFeatures 
    : allFeatures.filter(f => f.category === activeCategory);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <div className="bg-slate-900 pt-28 pb-20 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 animate-fade-in-up">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-900/50 border border-blue-700 text-blue-300 font-semibold tracking-wide uppercase text-xs mb-4">
            Platform Capabilities
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Powerful Tools for <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Modern Pharma Sales</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Explore the comprehensive suite of features designed to optimize the pharmaceutical sales workflow, from the warehouse to the pharmacy shelf.
          </p>
        </div>
      </div>

      {/* Interactive Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl shadow-blue-900/5 border border-slate-100 p-2 flex flex-wrap justify-center gap-2 animate-fade-in-up animation-delay-200">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/30 transform scale-105'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-blue-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Feature Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredFeatures.map((mod) => (
            <div key={mod.id} className="bg-white rounded-3xl shadow-sm hover:shadow-2xl hover:shadow-blue-900/10 transition-all duration-300 p-8 border border-slate-100 hover:-translate-y-1 group animate-fade-in-up flex flex-col h-full">
              <div className="flex items-start justify-between mb-6">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${mod.color} shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform duration-300`}>
                  {mod.icon}
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${mod.bg} text-slate-600`}>
                  {mod.category}
                </span>
              </div>
              
              <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">{mod.title}</h3>
              <p className="text-slate-600 leading-relaxed mb-6 flex-grow">{mod.desc}</p>
              
              <div className="bg-slate-50 rounded-xl p-5 border border-slate-100">
                <h4 className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wide flex items-center gap-2">
                    <Zap size={14} className="text-amber-500" /> Key Benefits
                </h4>
                <ul className="space-y-2">
                    {mod.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-start text-sm text-slate-600">
                            <Check size={16} className="text-emerald-500 mr-2 mt-0.5 flex-shrink-0" />
                            {benefit}
                        </li>
                    ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* How It Works Process */}
      <div className="bg-white py-24 border-t border-slate-100">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">How PharmaMed Works</h2>
                <p className="text-slate-500 max-w-2xl mx-auto">A seamless ecosystem connecting the entire pharmaceutical supply chain.</p>
            </div>
            
            <div className="relative">
                {/* Connecting Line */}
                <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 z-0"></div>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                    {[
                        { icon: <Pill size={24}/>, title: "Pharma Company", desc: "Uploads products & assigns targets" },
                        { icon: <Stethoscope size={24}/>, title: "Medical Rep", desc: "Visits doctors & collects orders" },
                        { icon: <ShoppingCart size={24}/>, title: "Pharmacy", desc: "Receives stock & sells to patients" },
                        { icon: <Database size={24}/>, title: "Data Insights", desc: "Real-time analytics for all parties" }
                    ].map((step, i) => (
                        <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 text-center shadow-lg hover:shadow-xl hover:border-blue-300 transition-all duration-300">
                            <div className="w-16 h-16 mx-auto bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-4 border-4 border-white shadow-sm">
                                {step.icon}
                            </div>
                            <h3 className="font-bold text-lg text-slate-900 mb-2">{step.title}</h3>
                            <p className="text-sm text-slate-500">{step.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
         </div>
      </div>

      {/* Technology Section */}
      <div className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-20 items-center">
             <div className="animate-fade-in-up">
               <h2 className="text-3xl font-bold text-slate-900 mb-6">Built on Robust Technology</h2>
               <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                 PharmaMed utilizes a state-of-the-art tech stack ensuring 99.9% uptime, real-time data synchronization, and bank-grade security for all transactions.
               </p>
               
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                 {[
                    { title: "Cloud Native", icon: <Globe size={18}/>, desc: "Infinite scalability on demand" },
                    { title: "Offline First", icon: <Database size={18}/>, desc: "Syncs when connection restores" },
                    { title: "AES Encryption", icon: <Lock size={18}/>, desc: "Bank-grade data protection" },
                    { title: "Open API", icon: <Cpu size={18}/>, desc: "Seamless ERP integration" }
                 ].map((item, i) => (
                   <div key={i} className="flex items-start p-4 bg-white rounded-xl border border-slate-100 shadow-sm">
                     <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center mt-0.5 text-blue-600">
                        {item.icon}
                     </div>
                     <div className="ml-3">
                        <h4 className="font-bold text-slate-900 text-sm">{item.title}</h4>
                        <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                     </div>
                   </div>
                 ))}
               </div>
             </div>
             <div className="mt-12 lg:mt-0 relative animate-fade-in-up animation-delay-200">
               <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-cyan-500 rounded-3xl transform rotate-3 opacity-20 blur-xl"></div>
               <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" alt="Tech Architecture" className="relative rounded-3xl shadow-2xl border border-white" />
             </div>
          </div>
        </div>
      </div>
      
      {/* Call to Action */}
      <div className="bg-white py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl p-12 text-white shadow-2xl shadow-blue-500/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl transform translate-x-10 -translate-y-10"></div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to experience these features?</h2>
            <p className="text-blue-50 text-lg mb-8 max-w-2xl mx-auto">Start your 14-day free trial today. No credit card required.</p>
            <div className="flex justify-center gap-4">
                <Link to="/contact">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-50 border-none shadow-xl">
                    Request Demo <ArrowRight size={18} className="ml-2" />
                </Button>
                </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};