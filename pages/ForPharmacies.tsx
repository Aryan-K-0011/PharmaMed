import React, { useState } from 'react';
import { Button } from '../components/Button';
import { ShoppingBag, Truck, CreditCard, History, Search, Package, ChevronRight, Zap, BarChart3, ShieldCheck, RefreshCw, Smartphone, Box, CheckCircle, Loader2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const ForPharmacies: React.FC = () => {
  const { openAuth, user } = useAuth();
  const navigate = useNavigate();
  
  // Simulation States
  const [reorderStatus, setReorderStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleReorder = () => {
    if (reorderStatus !== 'idle') return;
    setReorderStatus('loading');
    setTimeout(() => setReorderStatus('success'), 2000);
  };

  const handlePayment = () => {
    if (paymentStatus !== 'idle') return;
    setPaymentStatus('loading');
    setTimeout(() => setPaymentStatus('success'), 1500);
  };

  const handleStartOrdering = () => {
      if (user) {
          navigate('/dashboard/orders');
      } else {
          openAuth('signup');
      }
  };
  
  return (
    <div className="min-h-screen bg-slate-50">
       {/* Futuristic Hero */}
       <div className="bg-slate-900 pt-28 pb-32 relative overflow-hidden">
        {/* Glowing Background Elements */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 animate-fade-in-up text-center lg:text-left">
               <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-900/30 border border-cyan-500/50 text-cyan-300 text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-sm">
                 <Zap size={12} className="fill-cyan-300" /> Next-Gen Pharmacy OS
               </div>
               <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-[1.1] tracking-tight">
                 The Future of <br/>
                 <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400">Inventory Control</span>
               </h1>
               <p className="text-slate-400 text-lg mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0">
                 Ditch the manual logbooks. Experience AI-driven stock predictions, automated one-click ordering, and real-time supply chain visibility.
               </p>
               <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Button size="lg" onClick={() => user ? navigate('/dashboard') : openAuth('signup')} className="shadow-lg shadow-cyan-500/20 bg-gradient-to-r from-cyan-600 to-blue-600 border-none">
                    Upgrade Your Pharmacy
                  </Button>
                  <Link to="/contact">
                      <Button size="lg" variant="outline" className="text-white border-slate-700 hover:bg-white/10 hover:border-white hover:text-white">
                        Request Demo
                      </Button>
                  </Link>
               </div>
            </div>

            {/* Futuristic Dashboard Simulation */}
            <div className="lg:w-1/2 w-full animate-fade-in-up animation-delay-200">
               <div className="relative rounded-2xl bg-slate-800/80 backdrop-blur-xl border border-slate-700 p-6 shadow-2xl">
                  {/* Fake UI Header */}
                  <div className="flex items-center justify-between mb-6 border-b border-slate-700 pb-4">
                    <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                    <div className="text-xs font-mono text-slate-500">live_inventory_feed.json</div>
                  </div>
                  
                  {/* Fake UI Content */}
                  <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 rounded-xl bg-slate-900/50 border border-slate-700/50">
                         <div className="flex items-center gap-4">
                            <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400"><Package size={20}/></div>
                            <div>
                                <div className="text-sm font-bold text-white">Amoxicillin 500mg</div>
                                <div className="text-xs text-slate-400">Stock: <span className="text-red-400">Low (12 boxes)</span></div>
                            </div>
                         </div>
                         <button 
                            onClick={handleReorder}
                            disabled={reorderStatus !== 'idle'}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${
                                reorderStatus === 'success' ? 'bg-emerald-600 text-white cursor-default' : 
                                reorderStatus === 'loading' ? 'bg-blue-600/50 text-white cursor-wait' :
                                'bg-blue-600 text-white hover:bg-blue-500'
                            }`}
                         >
                            {reorderStatus === 'loading' && <Loader2 size={12} className="animate-spin"/>}
                            {reorderStatus === 'success' ? 'Ordered ✓' : reorderStatus === 'loading' ? 'Processing' : 'Auto-Reorder'}
                         </button>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 rounded-xl bg-slate-900/50 border border-slate-700/50">
                         <div className="flex items-center gap-4">
                            <div className="p-2 bg-emerald-500/20 rounded-lg text-emerald-400"><Truck size={20}/></div>
                            <div>
                                <div className="text-sm font-bold text-white">Order #ORD-9921</div>
                                <div className="text-xs text-slate-400">Status: <span className="text-emerald-400">Arriving in 25 mins</span></div>
                            </div>
                         </div>
                         <div className="w-24 h-1 bg-slate-700 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 w-[80%] animate-pulse"></div>
                         </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                          <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-700/50">
                             <div className="text-xs text-slate-400 mb-1">Monthly Sales</div>
                             <div className="text-xl font-bold text-white">$42,590</div>
                             <div className="text-xs text-emerald-400 flex items-center mt-1"><BarChart3 size={10} className="mr-1"/> +12.5%</div>
                          </div>
                          <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-700/50">
                             <div className="text-xs text-slate-400 mb-1">Pending Invoices</div>
                             <div className="text-xl font-bold text-white">3</div>
                             <div 
                                onClick={handlePayment}
                                className={`text-xs flex items-center mt-1 cursor-pointer hover:underline ${
                                    paymentStatus === 'success' ? 'text-emerald-400' : 'text-blue-400'
                                }`}
                             >
                                 {paymentStatus === 'loading' ? 'Processing...' : paymentStatus === 'success' ? 'Paid ✓' : 'Pay Now \u2192'}
                             </div>
                          </div>
                      </div>
                  </div>

                  {/* Floating Notification */}
                  {reorderStatus === 'success' && (
                    <div className="absolute -right-4 top-20 bg-white p-3 rounded-lg shadow-lg animate-bounce duration-[3000ms] flex items-center gap-3 z-20">
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600"><CheckCircle size={16}/></div>
                        <div>
                            <div className="text-xs font-bold text-slate-900">Restock Initiated</div>
                            <div className="text-[10px] text-slate-500">Amoxicillin 500mg</div>
                        </div>
                    </div>
                  )}
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bento Grid Features */}
      <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Complete Pharmacy Intelligence</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">One platform to manage your entire retail operation.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
            {/* Feature 1 - Large */}
            <div className="md:col-span-2 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 text-white relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-500"></div>
                <div className="relative z-10 h-full flex flex-col justify-between">
                    <div>
                        <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6">
                            <ShoppingBag size={24} />
                        </div>
                        <h3 className="text-3xl font-bold mb-2">Smart Procurement</h3>
                        <p className="text-blue-100 text-lg max-w-md">Connect with 500+ distributors. Compare prices in real-time and order the best deal automatically.</p>
                    </div>
                    <div 
                        onClick={handleStartOrdering}
                        className="flex items-center gap-2 text-sm font-bold bg-white/10 w-fit px-4 py-2 rounded-full backdrop-blur-sm hover:bg-white/20 cursor-pointer transition-colors"
                    >
                        Start Ordering <ChevronRight size={16} />
                    </div>
                </div>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <BarChart3 size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Profit Analytics</h3>
                <p className="text-slate-600">Identify your best-selling drugs and dead stock with detailed visual reports.</p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
                <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Truck size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Live Tracking</h3>
                <p className="text-slate-600">Uber-style tracking for your medicine deliveries. Know exactly when stock arrives.</p>
            </div>

            {/* Feature 4 - Large */}
            <div className="md:col-span-2 bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden group">
                <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-cyan-900/50 to-transparent"></div>
                <div className="relative z-10 h-full flex flex-col justify-between">
                    <div>
                        <div className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center mb-6 border border-slate-700">
                            <RefreshCw size={24} className="text-cyan-400"/>
                        </div>
                        <h3 className="text-3xl font-bold mb-2">Automated Expiry Management</h3>
                        <p className="text-slate-400 text-lg max-w-md">The system alerts you 3 months before medicines expire and auto-generates return notes for distributors.</p>
                    </div>
                </div>
            </div>
        </div>
      </div>
      
      {/* 3 Step Process */}
      <div className="bg-white py-24 border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-12">
                  {[
                      { num: "01", title: "Create Account", desc: "Upload your drug license & GST." },
                      { num: "02", title: "Map Distributors", desc: "Select your preferred suppliers." },
                      { num: "03", title: "Go Digital", desc: "Start ordering in under 5 mins." }
                  ].map((step, i) => (
                      <div key={i} className="flex flex-col items-center text-center group">
                          <div className="w-20 h-20 rounded-full border-2 border-slate-100 flex items-center justify-center text-3xl font-black text-slate-300 mb-6 group-hover:border-blue-500 group-hover:text-blue-600 transition-all duration-300 bg-white z-10 relative">
                              {step.num}
                          </div>
                          <h3 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h3>
                          <p className="text-slate-500">{step.desc}</p>
                      </div>
                  ))}
              </div>
          </div>
      </div>

       {/* Final CTA */}
       <div className="py-20 bg-slate-50">
         <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-12 text-center text-white relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500 rounded-full blur-[100px] opacity-20"></div>
                <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-cyan-500 rounded-full blur-[100px] opacity-20"></div>
                
                <h2 className="text-3xl md:text-5xl font-bold mb-6 relative z-10">Stop Managing. Start Growing.</h2>
                <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto relative z-10">
                    Join 10,000+ modern pharmacies running on PharmaMed.
                </p>
                <div className="relative z-10">
                    <Button onClick={() => openAuth('signup')} size="lg" className="bg-blue-600 hover:bg-blue-500 border-none shadow-xl h-14 px-10 text-lg">
                        Get Started for Free
                    </Button>
                    <p className="mt-4 text-xs text-slate-500">No credit card required • Cancel anytime</p>
                </div>
            </div>
         </div>
      </div>
    </div>
  );
};