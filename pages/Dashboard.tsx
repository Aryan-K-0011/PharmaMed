import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { Link, Navigate } from 'react-router-dom';
import { ShoppingCart, TrendingUp, Users, DollarSign, MapPin, Phone, FileText, X, Clock, ChevronLeft, ChevronRight, Plus, Calendar as CalendarIcon, CheckCircle2, AlertCircle, Loader2, Check, History } from 'lucide-react';
import { Button } from '../components/Button';

interface ScheduleEvent {
  id: number;
  date: string; // YYYY-MM-DD
  time: string;
  title: string;
  type: string;
  location: string;
  contact: string;
  notes: string;
  color: string;
  badgeColor: string;
}

interface SalesEntry {
  id: number;
  date: string;
  amount: number;
  doctorsVisited: number;
  ordersBooked: number;
  status: 'Pending' | 'Approved';
}

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { addNotification } = useNotification();
  
  // Helper to format date as YYYY-MM-DD
  const formatDate = (date: Date) => {
      return date.toISOString().split('T')[0];
  };

  const today = new Date();
  const todayStr = formatDate(today);

  // Mock Sales Data
  const [salesEntries, setSalesEntries] = useState<SalesEntry[]>([
    { id: 101, date: '2023-10-24', amount: 1250.00, doctorsVisited: 5, ordersBooked: 3, status: 'Approved' },
    { id: 102, date: '2023-10-23', amount: 850.50, doctorsVisited: 4, ordersBooked: 2, status: 'Approved' },
    { id: 103, date: '2023-10-22', amount: 2340.00, doctorsVisited: 8, ordersBooked: 6, status: 'Approved' },
    { id: 104, date: '2023-10-21', amount: 1540.00, doctorsVisited: 6, ordersBooked: 4, status: 'Approved' },
    { id: 105, date: '2023-10-20', amount: 920.00, doctorsVisited: 5, ordersBooked: 2, status: 'Approved' },
    { id: 106, date: '2023-10-19', amount: 1100.00, doctorsVisited: 7, ordersBooked: 5, status: 'Approved' },
  ]);

  // View All State
  const [showAllHistory, setShowAllHistory] = useState(false);

  // Initial Schedule Data
  const initialEvents: ScheduleEvent[] = [
    { 
      id: 1,
      date: todayStr,
      time: '09:00 AM', 
      title: 'Visit Dr. Sarah Smith', 
      type: 'Detailing', 
      location: 'City Heart Clinic, Room 302',
      contact: 'Reception: +1 (555) 123-4567',
      notes: 'Present new cardiology study results and leave samples of CardiaFix.',
      color: 'border-blue-500',
      badgeColor: 'bg-blue-100 text-blue-700'
    },
    { 
      id: 2,
      date: todayStr,
      time: '11:30 AM', 
      title: 'City Health Pharmacy', 
      type: 'Order Collection', 
      location: '45 Main St, Downtown',
      contact: 'Mr. John (Pharmacist)',
      notes: 'Collect monthly stock order and check for expiry returns.',
      color: 'border-cyan-500',
      badgeColor: 'bg-cyan-100 text-cyan-700'
    },
  ];

  const [scheduleItems, setScheduleItems] = useState<ScheduleEvent[]>(initialEvents);
  const [selectedEvent, setSelectedEvent] = useState<ScheduleEvent | null>(null);
  const [showCalendar, setShowCalendar] = useState(false);
  
  // Sales Modal States
  const [showSalesModal, setShowSalesModal] = useState(false);
  const [newSale, setNewSale] = useState({ amount: '', doctors: '', orders: '', notes: '' });
  const [isSubmittingSale, setIsSubmittingSale] = useState(false);

  // Calendar State
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Action States
  const [actionLoading, setActionLoading] = useState<'checkin' | 'reschedule' | null>(null);
  const [notification, setLocalNotification] = useState<{title: string, message: string} | null>(null);

  // Stats Calculations
  const totalSales = salesEntries.reduce((acc, curr) => acc + curr.amount, 0);
  const thisMonthSales = salesEntries
    .filter(e => e.date.startsWith('2023-10')) // Simplified for demo
    .reduce((acc, curr) => acc + curr.amount, 0);

  // Protect the route
  if (!user) {
      return <Navigate to="/" replace />;
  }

  const handleCheckIn = () => {
    if (!selectedEvent) return;
    setActionLoading('checkin');
    
    setTimeout(() => {
        setScheduleItems(prev => prev.filter(item => item.id !== selectedEvent.id));
        setActionLoading(null);
        const eventTitle = selectedEvent.title;
        setSelectedEvent(null);
        showLocalNotification('Checked In Successfully', `Completed visit: ${eventTitle}`);
        addNotification('Visit Completed', `You checked in at ${eventTitle}`, 'success');
    }, 1500);
  };

  const handleReschedule = () => {
    if (!selectedEvent) return;
    setActionLoading('reschedule');
    setTimeout(() => {
        const tomorrow = new Date(new Date(selectedEvent.date).getTime() + 24 * 60 * 60 * 1000);
        const tomorrowStr = formatDate(tomorrow);
        setScheduleItems(prev => prev.map(item => 
             item.id === selectedEvent.id ? { ...item, date: tomorrowStr, time: 'TBD' } : item
        ));
        setActionLoading(null);
        const eventTitle = selectedEvent.title;
        setSelectedEvent(null);
        showLocalNotification('Visit Rescheduled', `${eventTitle} moved to tomorrow.`);
    }, 1500);
  };

  const handleSubmitSale = (e: React.FormEvent) => {
      e.preventDefault();
      setIsSubmittingSale(true);
      
      setTimeout(() => {
          const entry: SalesEntry = {
              id: Date.now(),
              date: todayStr,
              amount: parseFloat(newSale.amount) || 0,
              doctorsVisited: parseInt(newSale.doctors) || 0,
              ordersBooked: parseInt(newSale.orders) || 0,
              status: 'Pending'
          };
          
          setSalesEntries([entry, ...salesEntries]);
          setIsSubmittingSale(false);
          setShowSalesModal(false);
          setNewSale({ amount: '', doctors: '', orders: '', notes: '' });
          showLocalNotification('Sales Submitted', `Daily sales of $${entry.amount} logged.`);
          addNotification('Sales Report', `You submitted a sales report of $${entry.amount}`, 'success');
      }, 1500);
  };

  const showLocalNotification = (title: string, message: string) => {
      setLocalNotification({ title, message });
      setTimeout(() => setLocalNotification(null), 4000);
  }

  // Calendar Helpers
  const getDaysInMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const getFirstDayOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  const changeMonth = (offset: number) => {
      const newDate = new Date(currentMonth);
      newDate.setMonth(newDate.getMonth() + offset);
      setCurrentMonth(newDate);
  };
  const getEventsForDate = (dateStr: string) => scheduleItems.filter(i => i.date === dateStr);
  const todayEvents = getEventsForDate(todayStr);

  const currentDateDisplay = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  // Filter visible history
  const visibleHistory = showAllHistory ? salesEntries : salesEntries.slice(0, 3);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      
      {/* Notification Toast */}
      {notification && (
        <div className="fixed top-24 right-4 z-[60] animate-fade-in-up">
            <div className="bg-white/90 backdrop-blur-md border-l-4 border-emerald-500 shadow-2xl rounded-r-xl p-4 flex items-center gap-4 max-w-sm ring-1 ring-black/5">
                <div className="bg-emerald-100 p-2 rounded-full text-emerald-600 shadow-sm">
                    <Check size={20} />
                </div>
                <div>
                    <h4 className="font-bold text-slate-900">{notification.title}</h4>
                    <p className="text-sm text-slate-600">{notification.message}</p>
                </div>
                <button onClick={() => setLocalNotification(null)} className="ml-2 text-slate-400 hover:text-slate-600 transition-colors">
                    <X size={16} />
                </button>
            </div>
        </div>
      )}

      {/* Futuristic Header */}
      <div className="bg-slate-900 pt-10 pb-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-end gap-6">
                <div>
                    <div className="flex items-center gap-2 text-cyan-400 text-sm font-bold uppercase tracking-wider mb-2">
                        Welcome Back
                    </div>
                    <h1 className="text-4xl font-bold text-white mb-1">{user.name}</h1>
                    <p className="text-slate-400">{currentDateDisplay}</p>
                </div>
                <div className="flex gap-3">
                    <Button onClick={() => setShowSalesModal(true)} className="bg-gradient-to-r from-blue-600 to-cyan-600 shadow-lg shadow-cyan-500/20 border-none gap-2">
                        <Plus size={18} /> Log Daily Sales
                    </Button>
                </div>
            </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
              { label: 'Total Sales (All Time)', val: `$${totalSales.toLocaleString()}`, icon: <DollarSign size={20} />, color: 'from-blue-500 to-blue-600', sub: 'Lifetime Earnings', trend: 'up' },
              { label: 'This Month Sales', val: `$${thisMonthSales.toLocaleString()}`, icon: <TrendingUp size={20} />, color: 'from-cyan-500 to-cyan-600', sub: 'Current Month', trend: 'up' },
              { label: 'Visits Today', val: `${todayEvents.length} Pending`, icon: <MapPin size={20} />, color: 'from-indigo-500 to-indigo-600', sub: 'Scheduled Visits', trend: 'neutral' },
              { label: 'Reports Submitted', val: `${salesEntries.length}`, icon: <FileText size={20} />, color: 'from-emerald-500 to-emerald-600', sub: 'Total Submissions', trend: 'up' }
          ].map((stat, i) => (
            <div key={i} className="bg-white/80 backdrop-blur-xl p-6 rounded-2xl shadow-xl shadow-blue-900/5 border border-white/50 hover:-translate-y-1 transition-all duration-300 group">
                <div className="flex justify-between items-start mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} text-white shadow-lg`}>
                        {stat.icon}
                    </div>
                </div>
                <h3 className="text-3xl font-bold text-slate-900 mb-1">{stat.val}</h3>
                <p className="text-sm font-medium text-slate-500 mb-2">{stat.label}</p>
                <p className="text-xs text-slate-400">{stat.sub}</p>
            </div>
          ))}
        </div>

        {/* Main Dashboard Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
          {/* Left Column - Sales History */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                        <History size={20} className="text-blue-600"/> My Sales History
                    </h2>
                    <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => setShowAllHistory(!showAllHistory)}
                        className="text-blue-600 hover:bg-blue-50"
                    >
                        {showAllHistory ? 'Show Less' : 'View All'}
                    </Button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 text-slate-500 font-semibold uppercase tracking-wider text-xs border-b border-slate-100">
                        <tr>
                            <th className="px-6 py-4">Date</th>
                            <th className="px-6 py-4">Sales Amount</th>
                            <th className="px-6 py-4">Doctors Visited</th>
                            <th className="px-6 py-4">Orders</th>
                            <th className="px-6 py-4">Status</th>
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                        {visibleHistory.map((entry) => (
                            <tr key={entry.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="px-6 py-5 font-medium text-slate-900">{entry.date}</td>
                            <td className="px-6 py-5 font-bold text-blue-600">${entry.amount.toFixed(2)}</td>
                            <td className="px-6 py-5 text-slate-600">{entry.doctorsVisited}</td>
                            <td className="px-6 py-5 text-slate-600">{entry.ordersBooked}</td>
                            <td className="px-6 py-5">
                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${
                                    entry.status === 'Approved' 
                                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' 
                                    : 'bg-amber-50 text-amber-700 border border-amber-100'
                                }`}>
                                    {entry.status}
                                </span>
                            </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>
          </div>

          {/* Right Column - Schedule */}
          <div className="flex flex-col gap-8">
            
            {/* Timeline Widget */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 relative overflow-hidden">
              <div className="flex items-center justify-between mb-6 relative z-10">
                <h2 className="text-lg font-bold text-slate-900">Today's Visits</h2>
                <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">{new Date().getDate()} Oct</span>
              </div>
              
              <div className="space-y-0 relative z-10 pl-2">
                <div className="absolute left-[29px] top-12 bottom-0 w-0.5 bg-slate-100 -z-0"></div>
                {todayEvents.length === 0 ? (
                    <div className="text-center py-10">
                        <CheckCircle2 size={48} className="mx-auto text-emerald-200 mb-2"/>
                        <p className="text-slate-500 font-medium">All visits completed!</p>
                    </div>
                ) : (
                    todayEvents.map((item, idx) => (
                    <div key={item.id} onClick={() => setSelectedEvent(item)} className="flex gap-4 pb-6 relative group cursor-pointer animate-fade-in-up">
                        <div className={`flex-shrink-0 w-3 h-3 mt-1.5 rounded-full border-2 border-white shadow-sm z-10 ${idx === 0 ? 'bg-blue-600 ring-4 ring-blue-50' : 'bg-slate-300 group-hover:bg-blue-400'}`}></div>
                        <div className="flex-grow p-4 rounded-xl bg-slate-50 border border-slate-100 group-hover:bg-white group-hover:shadow-md transition-all">
                            <span className="text-xs font-bold text-slate-500">{item.time}</span>
                            <h4 className="text-sm font-bold text-slate-900 mt-1">{item.title}</h4>
                            <p className="text-xs text-slate-400 truncate">{item.location}</p>
                        </div>
                    </div>
                    ))
                )}
              </div>
              
              <Button onClick={() => setShowCalendar(true)} variant="ghost" className="w-full mt-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50">
                View Full Calendar
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Sales Entry Modal */}
      {showSalesModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowSalesModal(false)}></div>
            <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in-up">
                <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                    <h3 className="text-xl font-bold text-slate-900">Log Daily Sales</h3>
                    <button onClick={() => setShowSalesModal(false)} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
                </div>
                <form onSubmit={handleSubmitSale} className="p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">Total Sales Amount ($)</label>
                        <input 
                            type="number" 
                            step="0.01"
                            required
                            className="w-full rounded-xl border border-slate-300 p-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                            placeholder="0.00"
                            value={newSale.amount}
                            onChange={e => setNewSale({...newSale, amount: e.target.value})}
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1">Doctors Visited</label>
                            <input 
                                type="number" 
                                required
                                className="w-full rounded-xl border border-slate-300 p-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                placeholder="0"
                                value={newSale.doctors}
                                onChange={e => setNewSale({...newSale, doctors: e.target.value})}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1">Orders Booked</label>
                            <input 
                                type="number" 
                                required
                                className="w-full rounded-xl border border-slate-300 p-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                placeholder="0"
                                value={newSale.orders}
                                onChange={e => setNewSale({...newSale, orders: e.target.value})}
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">Notes (Optional)</label>
                        <textarea 
                            className="w-full rounded-xl border border-slate-300 p-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                            rows={3}
                            placeholder="Any challenges or feedback..."
                            value={newSale.notes}
                            onChange={e => setNewSale({...newSale, notes: e.target.value})}
                        ></textarea>
                    </div>
                    <Button type="submit" className="w-full" disabled={isSubmittingSale}>
                        {isSubmittingSale ? <Loader2 className="animate-spin" size={20} /> : 'Submit Report'}
                    </Button>
                </form>
            </div>
        </div>
      )}

      {/* Calendar Modal */}
      {showCalendar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowCalendar(false)}></div>
            <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden animate-fade-in-up">
                <div className="p-6 bg-slate-900 text-white flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <button onClick={() => changeMonth(-1)} className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"><ChevronLeft size={18}/></button>
                        <h3 className="text-xl font-bold">{currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</h3>
                        <button onClick={() => changeMonth(1)} className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"><ChevronRight size={18}/></button>
                    </div>
                    <button onClick={() => setShowCalendar(false)} className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"><X size={18}/></button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-7 h-[500px]">
                    <div className="md:col-span-4 p-6 border-r border-slate-100 flex flex-col">
                        <div className="grid grid-cols-7 text-center mb-4">{['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (<div key={d} className="text-xs font-bold text-slate-400">{d}</div>))}</div>
                        <div className="grid grid-cols-7 gap-2 flex-grow auto-rows-min">
                             {Array.from({ length: getFirstDayOfMonth(currentMonth) }).map((_, i) => (<div key={`empty-${i}`} className="h-10"></div>))}
                             {Array.from({ length: getDaysInMonth(currentMonth) }).map((_, i) => {
                                 const day = i + 1;
                                 const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
                                 const dateStr = formatDate(date);
                                 const isSelected = formatDate(selectedDate) === dateStr;
                                 const hasEvents = getEventsForDate(dateStr).length > 0;
                                 return (
                                     <button key={day} onClick={() => setSelectedDate(date)} className={`h-10 w-10 rounded-full flex flex-col items-center justify-center text-sm font-medium transition-all relative ${isSelected ? 'bg-blue-600 text-white shadow-lg' : 'hover:bg-slate-100'}`}>
                                        {day}
                                        {hasEvents && !isSelected && (<span className="w-1 h-1 rounded-full bg-red-500 absolute bottom-1.5"></span>)}
                                     </button>
                                 )
                             })}
                        </div>
                    </div>
                    <div className="md:col-span-3 bg-slate-50 p-6 flex flex-col">
                        <h4 className="font-bold text-slate-900 text-lg mb-4">Tasks for <span className="text-blue-600">{selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span></h4>
                        <div className="space-y-3 overflow-y-auto pr-2 custom-scrollbar">
                            {getEventsForDate(formatDate(selectedDate)).length === 0 ? (
                                <div className="text-center py-10 opacity-50"><Clock size={40} className="mx-auto mb-2 text-slate-400"/><p className="text-sm">No tasks scheduled.</p></div>
                            ) : (
                                getEventsForDate(formatDate(selectedDate)).map(event => (
                                    <div key={event.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm cursor-pointer hover:shadow-md" onClick={() => { setShowCalendar(false); setSelectedEvent(event); }}>
                                        <div className="flex justify-between items-start mb-2"><span className="text-xs font-bold text-slate-500">{event.time}</span><span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${event.badgeColor}`}>{event.type}</span></div>
                                        <h5 className="font-bold text-slate-800 text-sm">{event.title}</h5>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
      )}

      {/* Event Details Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setSelectedEvent(null)}></div>
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in-up">
            <div className={`p-6 border-b border-slate-100 flex justify-between items-start ${selectedEvent.badgeColor.split(' ')[0]} bg-opacity-30`}>
              <div><span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-3 ${selectedEvent.badgeColor}`}>{selectedEvent.type}</span><h3 className="text-xl font-bold text-slate-900">{selectedEvent.title}</h3></div>
              <button onClick={() => setSelectedEvent(null)} className="text-slate-500 hover:text-slate-700 bg-white/80 rounded-full p-2"><X size={20} /></button>
            </div>
            <div className="p-8 space-y-6">
              <div className="flex items-start gap-4"><div className="mt-1 p-3 bg-blue-50 rounded-xl text-blue-600"><Clock size={20} /></div><div><h4 className="text-sm font-bold text-slate-900">Time & Date</h4><p className="text-slate-600 font-medium">{selectedEvent.time} on {new Date(selectedEvent.date).toLocaleDateString()}</p></div></div>
              <div className="flex items-start gap-4"><div className="mt-1 p-3 bg-blue-50 rounded-xl text-blue-600"><MapPin size={20} /></div><div><h4 className="text-sm font-bold text-slate-900">Location</h4><p className="text-slate-600 font-medium">{selectedEvent.location}</p></div></div>
              <div className="flex items-start gap-4"><div className="mt-1 p-3 bg-blue-50 rounded-xl text-blue-600"><Phone size={20} /></div><div><h4 className="text-sm font-bold text-slate-900">Contact</h4><p className="text-slate-600 font-medium">{selectedEvent.contact}</p></div></div>
              <div className="flex items-start gap-4"><div className="mt-1 p-3 bg-blue-50 rounded-xl text-blue-600"><FileText size={20} /></div><div><h4 className="text-sm font-bold text-slate-900">Notes</h4><p className="text-slate-600 text-sm leading-relaxed">{selectedEvent.notes}</p></div></div>
              <div className="pt-6 flex gap-4">
                <Button className="flex-1" onClick={handleCheckIn} disabled={actionLoading !== null}>{actionLoading === 'checkin' ? <><Loader2 size={18} className="animate-spin mr-2"/> Checking In...</> : 'Check In'}</Button>
                <Button variant="outline" className="flex-1" onClick={handleReschedule} disabled={actionLoading !== null}>{actionLoading === 'reschedule' ? <><Loader2 size={18} className="animate-spin mr-2"/> Rescheduling...</> : 'Reschedule'}</Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};