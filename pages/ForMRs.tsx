import React from 'react';
import { Button } from '../components/Button';
import { Calendar, TrendingUp, FileText, Map, ArrowRight, Smartphone, Target, Briefcase, Clock, Award, CheckCircle, Navigation } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const ForMRs: React.FC = () => {
  const { openAuth } = useAuth();
  
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <div className="relative bg-slate-900 pt-24 pb-32 overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[80px]"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="lg:w-1/2 animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/50 border border-blue-500/30 text-blue-300 text-xs font-bold uppercase tracking-wider mb-6">
                <Briefcase size={12} /> For Medical Representatives
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Your Personal <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Digital Assistant</span>
              </h1>
              <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                Stop worrying about paperwork and reporting. Focus on what you do best—building relationships with doctors and hitting your sales targets.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" onClick={() => openAuth('signup')} className="shadow-lg shadow-blue-500/20">
                  Join as MR
                </Button>
                <Link to="/features">
                  <Button size="lg" variant="outline" className="text-white border-slate-700 hover:bg-slate-800 hover:text-white hover:border-slate-600">
                    Explore Tools
                  </Button>
                </Link>
              </div>

              <div className="mt-10 pt-8 border-t border-slate-800 flex gap-8">
                 <div>
                    <div className="text-2xl font-bold text-white">2.5 hrs</div>
                    <div className="text-sm text-slate-500">Saved Daily</div>
                 </div>
                 <div>
                    <div className="text-2xl font-bold text-white">100%</div>
                    <div className="text-sm text-slate-500">Paperless</div>
                 </div>
                 <div>
                    <div className="text-2xl font-bold text-white">+15%</div>
                    <div className="text-sm text-slate-500">Incentive Growth</div>
                 </div>
              </div>
            </div>

            <div className="lg:w-1/2 relative animate-fade-in-up animation-delay-200">
               <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border border-slate-700 bg-slate-800">
                 <img 
                   src="https://www.checkit.net/hubfs/Imported_Blog_Media/nurse%20using%20a%20personal%20digital%20assistant%20in%20healthcare.jpeg" 
                   alt="MR Dashboard on Tablet" 
                   className="w-full h-auto opacity-90 hover:opacity-100 transition-opacity duration-500"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>
                 
                 {/* Floating UI Element */}
                 <div className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white">
                            <CheckCircle size={20} />
                        </div>
                        <div>
                            <p className="text-white font-bold text-sm">Target Achieved</p>
                            <p className="text-emerald-300 text-xs">You unlocked the Q3 Bonus!</p>
                        </div>
                    </div>
                    <span className="text-white font-bold text-lg">$1,250</span>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* A Day in the Life Section */}
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-slate-900">Your Day, Optimized</h2>
                <p className="mt-4 text-slate-600 max-w-2xl mx-auto">See how PharmaMed streamlines your workflow from the moment you start your day.</p>
            </div>

            <div className="relative">
                {/* Vertical Line for Desktop */}
                <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-blue-100 -translate-x-1/2"></div>

                <div className="space-y-12 md:space-y-24">
                    {/* Step 1 */}
                    <div className="relative flex flex-col md:flex-row items-center justify-between group">
                        <div className="md:w-5/12 text-center md:text-right pr-0 md:pr-12 order-2 md:order-1">
                            <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">09:00 AM — Smart Planning</h3>
                            <p className="text-slate-600">Start your day with an AI-generated route. The app highlights high-priority doctors and pharmacies near you to minimize travel time.</p>
                        </div>
                        <div className="absolute left-1/2 -translate-x-1/2 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center border-4 border-white shadow-lg z-10 order-1 md:order-2 mb-4 md:mb-0">
                            <Navigation size={18} />
                        </div>
                        <div className="md:w-5/12 pl-0 md:pl-12 order-3">
                            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 shadow-sm group-hover:shadow-md transition-all">
                                <div className="flex items-center gap-3 text-sm text-slate-600">
                                    <Map size={16} className="text-blue-500"/> Suggested Route: City Center (5 Visits)
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Step 2 */}
                    <div className="relative flex flex-col md:flex-row items-center justify-between group">
                        <div className="md:w-5/12 text-center md:text-right pr-0 md:pr-12 order-2 md:order-1">
                             <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 shadow-sm group-hover:shadow-md transition-all">
                                <div className="flex items-center gap-3 text-sm text-slate-600">
                                    <Smartphone size={16} className="text-cyan-500"/> e-Detailing Mode Active
                                </div>
                            </div>
                        </div>
                        <div className="absolute left-1/2 -translate-x-1/2 w-10 h-10 bg-cyan-500 text-white rounded-full flex items-center justify-center border-4 border-white shadow-lg z-10 order-1 md:order-2 mb-4 md:mb-0">
                            <Smartphone size={18} />
                        </div>
                        <div className="md:w-5/12 pl-0 md:pl-12 order-3">
                            <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-cyan-600 transition-colors">11:00 AM — Impactful Detailing</h3>
                            <p className="text-slate-600">Engage doctors with interactive presentations on your tablet. Log feedback instantly without opening a notebook.</p>
                        </div>
                    </div>

                    {/* Step 3 */}
                    <div className="relative flex flex-col md:flex-row items-center justify-between group">
                        <div className="md:w-5/12 text-center md:text-right pr-0 md:pr-12 order-2 md:order-1">
                            <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">04:00 PM — Order Taking</h3>
                            <p className="text-slate-600">Visit pharmacies, check stock levels, and punch in new orders directly. The distributor gets notified instantly.</p>
                        </div>
                        <div className="absolute left-1/2 -translate-x-1/2 w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center border-4 border-white shadow-lg z-10 order-1 md:order-2 mb-4 md:mb-0">
                            <FileText size={18} />
                        </div>
                        <div className="md:w-5/12 pl-0 md:pl-12 order-3">
                            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 shadow-sm group-hover:shadow-md transition-all">
                                <div className="flex items-center gap-3 text-sm text-slate-600">
                                    <CheckCircle size={16} className="text-indigo-500"/> Order #7829 Confirmed
                                </div>
                            </div>
                        </div>
                    </div>
                    
                     {/* Step 4 */}
                    <div className="relative flex flex-col md:flex-row items-center justify-between group">
                         <div className="md:w-5/12 text-center md:text-right pr-0 md:pr-12 order-2 md:order-1">
                             <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 shadow-sm group-hover:shadow-md transition-all">
                                <div className="flex items-center gap-3 text-sm text-slate-600">
                                    <Award size={16} className="text-amber-500"/> Daily Report Submitted
                                </div>
                            </div>
                        </div>
                        <div className="absolute left-1/2 -translate-x-1/2 w-10 h-10 bg-slate-800 text-white rounded-full flex items-center justify-center border-4 border-white shadow-lg z-10 order-1 md:order-2 mb-4 md:mb-0">
                            <Clock size={18} />
                        </div>
                        <div className="md:w-5/12 pl-0 md:pl-12 order-3">
                            <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-slate-700 transition-colors">06:00 PM — Done in Seconds</h3>
                            <p className="text-slate-600">No more late-night emails. Your daily call report is auto-generated based on your check-ins and activities.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-slate-900">Everything You Need to Succeed</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                 {[
                    { icon: <Target size={24}/>, title: "Target Tracking", desc: "Visualize your monthly targets with live progress bars. Know exactly how much more you need to sell to reach your bonus.", color: "text-rose-500", bg: "bg-rose-50" },
                    { icon: <TrendingUp size={24}/>, title: "Performance Analytics", desc: "Analyze your own data. See which doctors prescribe the most and which pharmacies are stocking out.", color: "text-emerald-500", bg: "bg-emerald-50" },
                    { icon: <Map size={24}/>, title: "Territory Management", desc: "Get a bird's eye view of your territory. Identify unvisited areas and optimize your coverage plan.", color: "text-blue-500", bg: "bg-blue-50" },
                    { icon: <Calendar size={24}/>, title: "Smart Scheduler", desc: "Drag and drop visits. Set reminders for follow-ups. Never miss an important appointment again.", color: "text-violet-500", bg: "bg-violet-50" },
                    { icon: <FileText size={24}/>, title: "Expense Management", desc: "Upload travel tickets and food bills instantly. Get reimbursements faster with digital claims.", color: "text-amber-500", bg: "bg-amber-50" },
                    { icon: <Smartphone size={24}/>, title: "Offline Mode", desc: "Work without internet. Data syncs automatically when you are back online. Perfect for remote areas.", color: "text-slate-500", bg: "bg-slate-200" },
                 ].map((item, i) => (
                     <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                         <div className={`w-12 h-12 rounded-xl ${item.bg} ${item.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                             {item.icon}
                         </div>
                         <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                         <p className="text-slate-600 leading-relaxed text-sm">{item.desc}</p>
                     </div>
                 ))}
            </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-white py-24">
         <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-3xl p-12 text-center text-white relative overflow-hidden shadow-2xl shadow-blue-500/30">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                
                <h2 className="text-3xl md:text-4xl font-bold mb-6 relative z-10">Ready to boost your career?</h2>
                <p className="text-blue-50 text-lg mb-10 max-w-2xl mx-auto relative z-10">
                    Join thousands of top-performing Medical Representatives who trust PharmaMed to manage their daily operations.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                    <Button onClick={() => openAuth('signup')} size="lg" className="bg-white text-blue-700 hover:bg-slate-50 border-none shadow-xl">
                        Sign Up Now
                    </Button>
                    <Link to="/contact">
                        <Button size="lg" variant="outline" className="text-white border-white/40 hover:bg-white/10 hover:border-white">
                            Contact Support
                        </Button>
                    </Link>
                </div>
            </div>
         </div>
      </div>
    </div>
  );
};