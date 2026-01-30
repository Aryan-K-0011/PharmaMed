import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { ArrowRight, CheckCircle, TrendingUp, Shield, Users, Briefcase, Building2, Star, Radio, Activity, Zap, Globe } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Home: React.FC = () => {
  const { user, openAuth } = useAuth();
  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (user) {
        navigate('/dashboard');
    } else {
        openAuth('signup');
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Live Ticker */}
      <div className="bg-slate-900 text-white text-xs py-2.5 overflow-hidden relative whitespace-nowrap border-b border-slate-800 z-20">
         <div className="inline-block animate-[marquee_25s_linear_infinite] px-4 font-mono">
            <span className="mx-6 flex items-center inline-flex gap-2"><TrendingUp size={12} className="text-emerald-400"/> PFIZER <span className="text-emerald-400">+1.2%</span></span>
            <span className="mx-6 flex items-center inline-flex gap-2"><TrendingUp size={12} className="text-emerald-400"/> MODERNA <span className="text-emerald-400">+0.8%</span></span>
            <span className="mx-6 flex items-center inline-flex gap-2"><TrendingUp size={12} className="text-red-400 rotate-180"/> J&J <span className="text-red-400">-0.4%</span></span>
            <span className="mx-6 flex items-center inline-flex gap-2"><Activity size={12} className="text-blue-400"/> FDA Approval: CardioFix v2</span>
            <span className="mx-6 flex items-center inline-flex gap-2"><TrendingUp size={12} className="text-emerald-400"/> MERCK <span className="text-emerald-400">+0.9%</span></span>
         </div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 lg:pt-32 lg:pb-40 overflow-hidden bg-white">
        {/* Background Mesh Gradient */}
        <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-to-b from-blue-50 to-white"></div>
        <div className="absolute -top-20 -right-20 w-[600px] h-[600px] bg-blue-400/10 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute top-40 -left-20 w-[400px] h-[400px] bg-cyan-400/10 rounded-full blur-[80px]"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            
            {/* Left Content */}
            <div className="text-center lg:text-left animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-bold mb-8 hover:bg-blue-100 transition-colors cursor-default">
                <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-ping"></span>
                The Future of Pharma Sales
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 tracking-tight leading-[1.1] mb-6">
                Bridge the Gap in <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Healthcare Sales</span>
              </h1>
              <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Empowering Medical Representatives and Pharmacies with a unified, data-driven platform to manage visits, orders, and inventory effortlessly.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button onClick={handleGetStarted} size="lg" className="rounded-full h-14 px-8 text-lg shadow-xl shadow-blue-500/20 hover:shadow-blue-500/30">
                    {user ? 'Go to Dashboard' : 'Get Started Now'} <ArrowRight size={20} className="ml-2" />
                </Button>
                <Link to="/features">
                  <Button variant="outline" size="lg" className="rounded-full h-14 px-8 text-lg border-slate-200 hover:bg-slate-50 text-slate-700">
                    See How It Works
                  </Button>
                </Link>
              </div>
              
              <div className="mt-10 flex items-center justify-center lg:justify-start gap-6 text-sm text-slate-500 font-medium">
                <div className="flex items-center gap-2">
                    <CheckCircle size={18} className="text-emerald-500" /> Free 14-day trial
                </div>
                <div className="flex items-center gap-2">
                    <CheckCircle size={18} className="text-emerald-500" /> No credit card required
                </div>
              </div>
            </div>

            {/* Right Image/Graphic */}
            <div className="relative animate-fade-in-up animation-delay-200 hidden lg:block">
               <div className="relative z-10 rounded-2xl bg-white shadow-2xl border border-slate-200 p-2 rotate-2 hover:rotate-0 transition-transform duration-500">
                  <img 
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80" 
                    alt="Analytics Dashboard" 
                    className="rounded-xl"
                  />
                  {/* Floating Card 1 */}
                  <div className="absolute -left-10 top-10 bg-white p-4 rounded-xl shadow-xl border border-slate-100 flex items-center gap-4 animate-bounce" style={{ animationDuration: '4s' }}>
                    <div className="bg-blue-100 p-3 rounded-full text-blue-600"><Users size={24}/></div>
                    <div>
                        <p className="text-xs text-slate-400 font-bold uppercase">New Clients</p>
                        <p className="text-xl font-bold text-slate-900">+128</p>
                    </div>
                  </div>
                   {/* Floating Card 2 */}
                   <div className="absolute -right-8 bottom-20 bg-white p-4 rounded-xl shadow-xl border border-slate-100 flex items-center gap-4 animate-bounce" style={{ animationDuration: '5s' }}>
                    <div className="bg-emerald-100 p-3 rounded-full text-emerald-600"><TrendingUp size={24}/></div>
                    <div>
                        <p className="text-xs text-slate-400 font-bold uppercase">Sales Growth</p>
                        <p className="text-xl font-bold text-slate-900">34.2%</p>
                    </div>
                  </div>
               </div>
               <div className="absolute inset-0 bg-blue-600 rounded-2xl transform rotate-6 opacity-10 translate-x-4 translate-y-4 -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof / Stats */}
      <section className="bg-white border-y border-slate-100 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-center text-sm font-bold text-slate-400 uppercase tracking-widest mb-8">Trusted by leading healthcare providers</p>
            <div className="flex flex-wrap justify-center gap-12 lg:gap-20 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                {['Pfizer', 'Novartis', 'Roche', 'Merck', 'Sanofi'].map((brand, i) => (
                    <span key={i} className="text-2xl font-black text-slate-300 hover:text-blue-600 cursor-default">{brand}</span>
                ))}
            </div>
        </div>
      </section>

      {/* Target Audience Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-6">Tailored for the Industry</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">Connecting every stakeholder in the pharmaceutical supply chain.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link to="/for-mrs" className="group">
                <div className="h-full bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2 transition-all duration-300">
                    <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-sm">
                    <Briefcase size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">Medical Reps</h3>
                    <p className="text-slate-600 leading-relaxed">
                    Optimize route planning, manage doctor visits, and track detailing effectiveness in real-time.
                    </p>
                    <div className="mt-6 flex items-center text-blue-600 font-semibold text-sm group-hover:translate-x-2 transition-transform">Learn more <ArrowRight size={16} className="ml-1"/></div>
                </div>
            </Link>
            <Link to="/for-pharmacies" className="group">
                <div className="h-full bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-cyan-500/10 hover:-translate-y-2 transition-all duration-300">
                    <div className="w-16 h-16 bg-cyan-50 text-cyan-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-cyan-600 group-hover:text-white transition-all duration-300 shadow-sm">
                    <Building2 size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-cyan-600 transition-colors">Pharmacies</h3>
                    <p className="text-slate-600 leading-relaxed">
                    Simplify inventory management, automate reordering, and connect with multiple distributors.
                    </p>
                    <div className="mt-6 flex items-center text-cyan-600 font-semibold text-sm group-hover:translate-x-2 transition-transform">Learn more <ArrowRight size={16} className="ml-1"/></div>
                </div>
            </Link>
            <Link to="/for-distributors" className="group">
                <div className="h-full bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-2 transition-all duration-300">
                    <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 shadow-sm">
                    <Users size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">Distributors</h3>
                    <p className="text-slate-600 leading-relaxed">
                    Gain real-time insights into field sales performance, stock levels, and regional demand.
                    </p>
                    <div className="mt-6 flex items-center text-indigo-600 font-semibold text-sm group-hover:translate-x-2 transition-transform">Learn more <ArrowRight size={16} className="ml-1"/></div>
                </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Highlight */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>
         <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none"></div>

         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="lg:flex lg:items-center lg:gap-20">
                <div className="lg:w-1/2 mb-12 lg:mb-0">
                    <div className="inline-block px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-bold uppercase tracking-widest mb-6 border border-blue-500/30">Why PharmaMed?</div>
                    <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">Intelligent Analytics for <br/><span className="text-blue-400">Smater Decisions</span></h2>
                    <p className="text-slate-400 text-lg mb-8 leading-relaxed">Stop guessing. Start knowing. Our platform aggregates data from thousands of visits to provide actionable insights that drive revenue.</p>
                    
                    <div className="space-y-6">
                        {[
                            { title: 'Real-time Tracking', desc: 'Monitor field force location and activities instantly.' },
                            { title: 'Predictive Ordering', desc: 'AI suggests stock replenishment before you run out.' },
                            { title: 'Secure Communication', desc: 'End-to-end encrypted messaging channel.' }
                        ].map((item, i) => (
                            <div key={i} className="flex gap-4 p-4 rounded-xl bg-slate-800/50 border border-slate-700 hover:border-blue-500/50 transition-colors">
                                <div className="mt-1 bg-blue-500/20 p-2 rounded-lg text-blue-400"><Zap size={20}/></div>
                                <div>
                                    <h4 className="font-bold text-lg">{item.title}</h4>
                                    <p className="text-slate-400 text-sm">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="lg:w-1/2">
                    <div className="relative rounded-2xl bg-gradient-to-b from-slate-800 to-slate-900 p-4 border border-slate-700 shadow-2xl">
                        <div className="absolute inset-0 bg-blue-500/10 blur-xl"></div>
                        <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80" alt="Dashboard" className="relative rounded-lg shadow-lg opacity-90 hover:opacity-100 transition-opacity" />
                    </div>
                </div>
            </div>
         </div>
      </section>

      {/* CTA */}
      <section className="py-20 relative bg-gradient-to-r from-blue-600 to-cyan-600 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10 text-white">
          <h2 className="text-4xl font-bold mb-6">Ready to transform your business?</h2>
          <p className="text-blue-50 text-xl mb-10">Join 10,000+ medical professionals using PharmaMed today.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button onClick={handleGetStarted} size="lg" className="bg-white text-blue-700 hover:bg-slate-100 border-none shadow-xl h-14 px-10">
               {user ? 'Go to Dashboard' : 'Get Started for Free'}
            </Button>
            <Link to="/contact">
               <Button variant="outline" size="lg" className="text-white border-white/40 hover:bg-white/10 hover:border-white hover:text-white h-14 px-10">
                 Talk to Sales
               </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};