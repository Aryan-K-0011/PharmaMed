import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { TrendingUp, Target, Award, UserCheck, Trophy, Medal, ChevronDown } from 'lucide-react';
import { Navigate } from 'react-router-dom';

export const Performance: React.FC = () => {
  const { user } = useAuth();
  const [weeklyFilter, setWeeklyFilter] = useState<'This Week' | 'Last Week'>('This Week');
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);

  if (!user) {
      return <Navigate to="/" replace />;
  }

  // Data for the chart
  const weeklyData = {
      'This Week': [45, 62, 38, 72, 54, 85, 20],
      'Last Week': [30, 45, 55, 60, 40, 70, 35]
  };

  const toggleFilter = () => setShowFilterDropdown(!showFilterDropdown);
  const selectFilter = (val: 'This Week' | 'Last Week') => {
      setWeeklyFilter(val);
      setShowFilterDropdown(false);
  };

  // Simple CSS-only bar chart component
  const BarChart = ({ data, color }: { data: number[], color: string }) => {
    const max = Math.max(...data);
    return (
      <div className="flex items-end justify-between h-40 gap-3 mt-4 px-2">
        {data.map((value, i) => (
          <div key={i} className="w-full flex flex-col items-center group">
             <div className="relative w-full flex justify-center h-full items-end">
                <span className="absolute bottom-[105%] text-xs font-bold text-slate-700 opacity-0 group-hover:opacity-100 transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                    {value}
                </span>
                <div 
                    style={{ height: `${(value / max) * 100}%` }} 
                    className={`w-full max-w-[20px] md:max-w-[40px] rounded-t-lg ${color} opacity-80 group-hover:opacity-100 transition-all duration-500 hover:shadow-[0_0_15px_rgba(59,130,246,0.5)]`}
                ></div>
             </div>
             <span className="text-[10px] md:text-xs text-slate-400 mt-3 font-bold">{['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'][i]}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
       <div className="bg-slate-900 pt-10 pb-20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <h1 className="text-3xl font-bold text-white mb-2">Performance Analytics</h1>
            <p className="text-slate-400">Track your sales targets and visit efficiency.</p>
        </div>
       </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
           <div className="bg-white p-8 rounded-3xl shadow-xl shadow-blue-900/5 border border-white/50 relative overflow-hidden group hover:-translate-y-1 transition-all duration-300">
             <div className="relative z-10">
                <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Monthly Achievement</p>
                <div className="flex items-end gap-3 mb-4">
                    <h3 className="text-4xl font-bold text-slate-900">84%</h3>
                    <span className="text-emerald-600 font-bold text-sm bg-emerald-50 px-2 py-1 rounded-lg mb-1 flex items-center">
                        <TrendingUp size={14} className="mr-1"/> +12%
                    </span>
                </div>
                <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-600 to-cyan-500 h-full rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" style={{ width: '84%' }}></div>
                </div>
             </div>
             <div className="absolute right-[-20px] bottom-[-20px] opacity-5 group-hover:opacity-10 transition-opacity">
                <Target size={140} />
             </div>
           </div>

           <div className="bg-white p-8 rounded-3xl shadow-xl shadow-blue-900/5 border border-white/50 group hover:-translate-y-1 transition-all duration-300">
             <div className="flex items-center justify-between mb-6">
                <div>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Visits Completed</p>
                    <h3 className="text-4xl font-bold text-slate-900 mt-2">142</h3>
                </div>
                <div className="p-4 bg-indigo-50 text-indigo-600 rounded-2xl">
                    <UserCheck size={28} />
                </div>
             </div>
             <div className="flex justify-between text-sm text-slate-500 font-medium">
                 <span>Target: 160</span>
                 <span className="text-indigo-600">18 Remaining</span>
             </div>
           </div>

           <div className="bg-white p-8 rounded-3xl shadow-xl shadow-blue-900/5 border border-white/50 group hover:-translate-y-1 transition-all duration-300">
             <div className="flex items-center justify-between mb-6">
                <div>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Incentive Earned</p>
                    <h3 className="text-4xl font-bold text-slate-900 mt-2">$1,250</h3>
                </div>
                <div className="p-4 bg-amber-50 text-amber-500 rounded-2xl">
                    <Award size={28} />
                </div>
             </div>
             <div className="inline-block bg-emerald-50 text-emerald-700 px-3 py-1 rounded-lg text-xs font-bold border border-emerald-100">
                 Eligible for Q3 Bonus
             </div>
           </div>
        </div>

        {/* Leaderboard Section */}
        <div className="bg-gradient-to-r from-slate-900 to-blue-950 rounded-3xl shadow-2xl p-8 text-white mb-8 relative overflow-hidden border border-white/10">
            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500 rounded-full blur-[100px] opacity-20 pointer-events-none"></div>
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
                <div>
                    <h2 className="text-2xl font-bold flex items-center gap-3"><Trophy className="text-yellow-400 fill-yellow-400"/> Regional Leaderboard</h2>
                    <p className="text-slate-400 mt-1">You are currently ranked <span className="text-white font-bold">#4</span> in the North-East Region.</p>
                </div>
                <div className="flex -space-x-3">
                    {[1,2,3].map(i => <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-800 bg-slate-700 flex items-center justify-center text-xs font-bold shadow-lg">MR{i}</div>)}
                    <div className="w-10 h-10 rounded-full border-2 border-slate-800 bg-blue-600 flex items-center justify-center text-xs font-bold shadow-lg">+12</div>
                </div>
            </div>
            
            <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden backdrop-blur-md">
                <table className="w-full text-left">
                    <thead className="bg-black/20 text-blue-200 text-xs uppercase font-bold tracking-wider">
                        <tr>
                            <th className="px-6 py-4">Rank</th>
                            <th className="px-6 py-4">Representative</th>
                            <th className="px-6 py-4">Target</th>
                            <th className="px-6 py-4">Achievement</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-sm">
                        {[
                            { rank: 1, name: "Jessica Wong", target: "$45k", ach: "112%" },
                            { rank: 2, name: "David Miller", target: "$42k", ach: "108%" },
                            { rank: 3, name: "Sarah Jenkins", target: "$40k", ach: "105%" },
                            { rank: 4, name: "You (John Doe)", target: "$38k", ach: "98%" },
                        ].map((row, i) => (
                            <tr key={i} className={`hover:bg-white/5 transition-colors ${i === 3 ? "bg-blue-600/20 border-l-4 border-blue-500" : ""}`}>
                                <td className="px-6 py-5 font-bold flex items-center gap-3">
                                    {i === 0 && <Medal size={18} className="text-yellow-400 drop-shadow-lg"/>}
                                    {i === 1 && <Medal size={18} className="text-slate-300 drop-shadow-lg"/>}
                                    {i === 2 && <Medal size={18} className="text-amber-600 drop-shadow-lg"/>}
                                    <span className={i < 3 ? "text-white" : "text-slate-300"}>#{row.rank}</span>
                                </td>
                                <td className="px-6 py-5 font-bold">{row.name}</td>
                                <td className="px-6 py-5 text-slate-400 font-mono">{row.target}</td>
                                <td className="px-6 py-5 font-bold text-emerald-400">{row.ach}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-lg text-slate-900">Weekly Sales Volume</h3>
                    <div className="relative">
                        <button 
                            onClick={toggleFilter}
                            className="flex items-center gap-2 text-sm font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-lg hover:bg-slate-200 transition-colors"
                        >
                            {weeklyFilter} <ChevronDown size={14}/>
                        </button>
                        {showFilterDropdown && (
                            <div className="absolute right-0 mt-2 w-32 bg-white rounded-lg shadow-xl border border-slate-100 overflow-hidden z-10 animate-fade-in-up">
                                <div onClick={() => selectFilter('This Week')} className="px-4 py-2 hover:bg-slate-50 cursor-pointer text-sm font-medium">This Week</div>
                                <div onClick={() => selectFilter('Last Week')} className="px-4 py-2 hover:bg-slate-50 cursor-pointer text-sm font-medium">Last Week</div>
                            </div>
                        )}
                    </div>
                </div>
                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                    <BarChart data={weeklyData[weeklyFilter]} color="bg-gradient-to-t from-blue-600 to-cyan-500" />
                </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-lg text-slate-900">Visits vs Orders</h3>
                    <div className="flex items-center gap-3 text-xs font-bold">
                        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-blue-500"></span> Visits</div>
                        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-indigo-500"></span> Orders</div>
                    </div>
                </div>
                <div className="flex items-end justify-between h-40 gap-4 mt-8 px-4">
                    {[
                        {v: 80, o: 40}, {v: 60, o: 55}, {v: 90, o: 30}, {v: 40, o: 20}, {v: 75, o: 65}
                    ].map((item, i) => (
                        <div key={i} className="w-full flex gap-2 items-end h-full justify-center group cursor-pointer">
                            <div style={{ height: `${item.v}%` }} className="w-4 bg-blue-500 rounded-t-sm opacity-80 group-hover:opacity-100 transition-all"></div>
                            <div style={{ height: `${item.o}%` }} className="w-4 bg-indigo-500 rounded-t-sm opacity-80 group-hover:opacity-100 transition-all"></div>
                        </div>
                    ))}
                </div>
                <div className="flex justify-between mt-4 px-4 text-xs text-slate-400 font-bold uppercase tracking-wide">
                    <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};