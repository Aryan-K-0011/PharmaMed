import React from 'react';
import { Target, Heart, Award, Users, Globe } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-slate-50 py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-teal-100 rounded-full blur-[80px] opacity-60 pointer-events-none transform -translate-x-1/2 -translate-y-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 animate-fade-in-up">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">About PharmaMed</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            We are dedicated to modernizing the pharmaceutical supply chain by connecting Medical Representatives and Pharmacies through cutting-edge technology.
          </p>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="animate-fade-in-up">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Mission</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              PharmaMed's mission is to empower pharmaceutical professionals with digital tools that enhance efficiency, transparency, and collaboration. We believe that by reducing administrative burdens, MRs can focus on what matters most—building relationships and educating healthcare providers.
            </p>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Vision</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              To be the leading digital ecosystem for the pharmaceutical sales industry, fostering a seamless connection between manufacturers, distributors, and retailers worldwide.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 animate-fade-in-up animation-delay-200 relative">
            <div className="absolute inset-0 bg-teal-500 rounded-2xl transform translate-x-3 translate-y-3"></div>
            <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" alt="Team meeting" className="relative rounded-2xl shadow-xl border border-white" />
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Core Values</h2>
            <p className="mt-4 text-slate-600 max-w-2xl mx-auto">The principles that guide our innovation and daily operations.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             <div className="bg-white p-10 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 text-center border border-slate-100 group">
                <div className="w-16 h-16 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                   <Target size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Innovation</h3>
                <p className="text-slate-600 leading-relaxed">Constantly improving our platform with the latest tech to solve real-world pharma challenges.</p>
             </div>
             <div className="bg-white p-10 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 text-center border border-slate-100 group">
                <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                   <Heart size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">User-Centric</h3>
                <p className="text-slate-600 leading-relaxed">Designing every feature with the end-user in mind, ensuring simplicity and ease of use.</p>
             </div>
             <div className="bg-white p-10 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 text-center border border-slate-100 group">
                <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                   <Award size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Integrity</h3>
                <p className="text-slate-600 leading-relaxed">Building trust through secure, reliable, and transparent business practices.</p>
             </div>
          </div>
        </div>
      </div>
      
      {/* Stats */}
      <div className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: <Users size={24} />, val: "50+", label: "Team Members" },
              { icon: <Globe size={24} />, val: "120+", label: "Cities" },
              { icon: <Award size={24} />, val: "15", label: "Awards Won" },
              { icon: <Heart size={24} />, val: "99%", label: "Client Retention" },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="mb-2 opacity-50">{stat.icon}</div>
                <div className="text-4xl font-bold mb-1">{stat.val}</div>
                <div className="text-slate-400 text-sm font-medium uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};