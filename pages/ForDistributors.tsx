import React from 'react';
import { Button } from '../components/Button';
import { Truck, Warehouse, TrendingUp, Globe, BarChart2, ShieldCheck, ArrowRight, Package, Users, FileText, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const ForDistributors: React.FC = () => {
  const { openAuth } = useAuth();
  
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <div className="bg-slate-900 pt-28 pb-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-violet-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 animate-fade-in-up text-center lg:text-left">
               <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-900/50 border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-widest mb-6">
                 <Truck size={12} /> Logistics & Supply Chain
               </div>
               <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-[1.1] tracking-tight">
                 Master Your <br/>
                 <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">Distribution Network</span>
               </h1>
               <p className="text-slate-400 text-lg mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0">
                 Gain full visibility over inventory, automate pharmacy orders, and optimize delivery routes with our AI-powered distribution platform.
               </p>
               <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Button size="lg" onClick={() => openAuth('signup')} className="shadow-lg shadow-indigo-500/20 bg-gradient-to-r from-indigo-600 to-violet-600 border-none">
                    Join Network
                  </Button>
                  <Link to="/contact">
                      <Button size="lg" variant="outline" className="text-white border-slate-700 hover:bg-white/10 hover:border-white hover:text-white">
                        Partner With Us
                      </Button>
                  </Link>
               </div>
            </div>

            {/* Dashboard Visual */}
            <div className="lg:w-1/2 w-full animate-fade-in-up animation-delay-200">
               <div className="relative rounded-2xl bg-slate-800/80 backdrop-blur-xl border border-slate-700 p-6 shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-500">
                  <div className="flex items-center justify-between mb-6 border-b border-slate-700 pb-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-indigo-500/20 rounded-lg flex items-center justify-center text-indigo-400"><Warehouse size={20}/></div>
                        <div>
                            <div className="text-sm font-bold text-white">Central Warehouse</div>
                            <div className="text-xs text-slate-400">Capacity: 85% Full</div>
                        </div>
                    </div>
                    <div className="text-xs font-mono text-emerald-400 flex items-center gap-1"><Activity size={12}/> Live Updates</div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="bg-slate-700/50 p-4 rounded-xl border border-slate-600">
                          <p className="text-xs text-slate-400 mb-1">Orders Today</p>
                          <p className="text-2xl font-bold text-white">1,245</p>
                          <p className="text-xs text-emerald-400 mt-1">+12% vs yesterday</p>
                      </div>
                      <div className="bg-slate-700/50 p-4 rounded-xl border border-slate-600">
                          <p className="text-xs text-slate-400 mb-1">Revenue</p>
                          <p className="text-2xl font-bold text-white">$482k</p>
                          <p className="text-xs text-emerald-400 mt-1">98% Collected</p>
                      </div>
                  </div>

                  <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 rounded-lg bg-slate-700/30 border border-slate-700">
                          <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center"><Package size={16}/></div>
                              <div className="text-sm text-white font-medium">Shipment #TRK-992</div>
                          </div>
                          <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded">In Transit</span>
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-lg bg-slate-700/30 border border-slate-700">
                          <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center"><Users size={16}/></div>
                              <div className="text-sm text-white font-medium">New Pharmacy Reg</div>
                          </div>
                          <span className="text-xs bg-amber-500/20 text-amber-300 px-2 py-1 rounded">Pending</span>
                      </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Unified Distribution Ecosystem</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">Connect your warehouse directly to thousands of pharmacies and MRs.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
                { icon: <Globe size={32}/>, title: "Territory Mapping", desc: "Visualize sales hotspots and optimize your delivery zones for maximum efficiency.", color: "text-indigo-600", bg: "bg-indigo-50" },
                { icon: <TrendingUp size={32}/>, title: "Demand Forecasting", desc: "AI algorithms predict stock requirements based on seasonal trends and disease outbreaks.", color: "text-violet-600", bg: "bg-violet-50" },
                { icon: <FileText size={32}/>, title: "Automated Billing", desc: "Generate GST-compliant invoices instantly and track payments with auto-reminders.", color: "text-blue-600", bg: "bg-blue-50" },
                { icon: <ShieldCheck size={32}/>, title: "Expiry Protection", desc: "Track batch numbers and expiry dates. Automated alerts prevent losses from expired stock.", color: "text-emerald-600", bg: "bg-emerald-50" },
                { icon: <Users size={32}/>, title: "Sales Force Sync", desc: "Collaborate with Pharma companies' MRs to push specific products in your region.", color: "text-amber-600", bg: "bg-amber-50" },
                { icon: <BarChart2 size={32}/>, title: "Credit Management", desc: "Set credit limits for pharmacies and get alerts when limits are breached.", color: "text-rose-600", bg: "bg-rose-50" },
            ].map((feature, i) => (
                <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                    <div className={`w-16 h-16 ${feature.bg} ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                        {feature.icon}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
                </div>
            ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-white py-24 border-t border-slate-100">
         <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-indigo-900 to-slate-900 rounded-3xl p-12 text-center text-white relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full blur-[100px] opacity-20"></div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 relative z-10">Scale Your Distribution Business</h2>
                <p className="text-indigo-200 text-lg mb-10 max-w-2xl mx-auto relative z-10">
                    Join the fastest growing pharmaceutical supply chain network.
                </p>
                <div className="relative z-10 flex justify-center gap-4">
                    <Button onClick={() => openAuth('signup')} size="lg" className="bg-white text-indigo-900 hover:bg-slate-100 border-none shadow-xl">
                        Register as Distributor
                    </Button>
                </div>
            </div>
         </div>
      </div>
    </div>
  );
};