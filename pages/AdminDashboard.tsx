import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { 
    Users, DollarSign, Activity, Shield, Search, MoreHorizontal, 
    Trash2, CheckCircle, XCircle, FileText, Download, BarChart2, Check, Edit
} from 'lucide-react';
import { Button } from '../components/Button';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { useNotification } from '../context/NotificationContext';

export const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const { addNotification } = useNotification();
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'sales' | 'activity'>('overview');
  const [searchTerm, setSearchTerm] = useState('');

  // Approval State
  const [approvals, setApprovals] = useState([
      { id: 1, name: 'Dr. Strange', role: 'MR Application', time: '2h ago' },
      { id: 2, name: 'Apex Pharmacy', role: 'Vendor Reg', time: '5h ago' },
      { id: 3, name: 'Stark Ind.', role: 'Distributor', time: '1d ago' },
  ]);

  // User State
  const [usersList, setUsersList] = useState([
      { id: 1, name: 'John Doe', role: 'MR', status: 'Active', region: 'North-East', joined: 'Oct 12, 2023' },
      { id: 2, name: 'City Health Rx', role: 'Pharmacy', status: 'Active', region: 'Downtown', joined: 'Oct 15, 2023' },
      { id: 3, name: 'Sarah Connor', role: 'MR', status: 'Pending', region: 'West Coast', joined: 'Oct 24, 2023' },
      { id: 4, name: 'MediCare Plus', role: 'Pharmacy', status: 'Suspended', region: 'South', joined: 'Sep 01, 2023' },
      { id: 5, name: 'Mike Ross', role: 'MR', status: 'Active', region: 'Central', joined: 'Oct 20, 2023' },
  ]);

  // Handle Approvals
  const handleApprove = (id: number, name: string) => {
      setApprovals(prev => prev.filter(item => item.id !== id));
      addNotification('Request Approved', `${name} has been approved.`, 'success');
  };

  const handleReject = (id: number, name: string) => {
      setApprovals(prev => prev.filter(item => item.id !== id));
      addNotification('Request Rejected', `${name} has been rejected.`, 'info');
  };

  // Handle User Actions
  const handleDeleteUser = (id: number, name: string) => {
      if(window.confirm(`Are you sure you want to delete ${name}?`)) {
          setUsersList(prev => prev.filter(user => user.id !== id));
          addNotification('User Deleted', `${name} has been removed.`, 'warning');
      }
  };

  const handleEditUser = (id: number) => {
      const userToEdit = usersList.find(u => u.id === id);
      if (!userToEdit) return;

      const newName = window.prompt("Edit User Name:", userToEdit.name);
      if (newName && newName.trim() !== "" && newName !== userToEdit.name) {
          setUsersList(prev => prev.map(u => u.id === id ? { ...u, name: newName } : u));
          addNotification('User Updated', 'User name has been updated successfully.', 'success');
      }
  };

  // Safe redirect logic
  if (!user) {
      return <Navigate to="/" replace />;
  }
  
  if (user.role !== 'Admin') {
      return <Navigate to="/dashboard" replace />;
  }

  // Mock Sales Data for Reports
  const salesReports = [
      { id: 201, date: '2023-10-24', mrName: 'John Doe', amount: 1250.00, status: 'Verified' },
      { id: 202, date: '2023-10-24', mrName: 'Sarah Connor', amount: 980.00, status: 'Verified' },
      { id: 203, date: '2023-10-24', mrName: 'Mike Ross', amount: 2100.00, status: 'Verified' },
      { id: 204, date: '2023-10-23', mrName: 'John Doe', amount: 850.50, status: 'Verified' },
      { id: 205, date: '2023-10-23', mrName: 'Sarah Connor', amount: 1100.00, status: 'Verified' },
      { id: 206, date: '2023-10-23', mrName: 'Mike Ross', amount: 1850.00, status: 'Verified' },
  ];

  // Calculate Company Total Sales
  const companyTotalSales = salesReports.reduce((acc, curr) => acc + curr.amount, 0);

  const filteredSales = salesReports.filter(report => 
      report.mrName.toLowerCase().includes(searchTerm.toLowerCase()) || 
      report.date.includes(searchTerm)
  );

  const handleExportSales = () => {
      const doc = new jsPDF();
      doc.text("PharmaMed Sales Report", 14, 16);
      doc.setFontSize(10);
      doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 22);

      const tableColumn = ["Date", "MR Name", "Amount", "Status"];
      const tableRows = filteredSales.map(item => [
          item.date,
          item.mrName,
          `$${item.amount.toFixed(2)}`,
          item.status
      ]);

      autoTable(doc, {
          head: [tableColumn],
          body: tableRows,
          startY: 30,
          theme: 'grid',
          headStyles: { fillColor: [124, 58, 237] } // Violet color
      });

      doc.save('sales_report.pdf');
  };

  const activities = [
      { id: 1, user: 'John Doe', action: 'Submitted Daily Sales Report', time: '10 mins ago', type: 'order' },
      { id: 2, user: 'City Health Rx', action: 'Updated Inventory', time: '25 mins ago', type: 'update' },
      { id: 3, user: 'System', action: 'Automated Backup Completed', time: '1 hour ago', type: 'system' },
      { id: 4, user: 'Sarah Connor', action: 'Registered new account', time: '2 hours ago', type: 'user' },
  ];

  const filteredUsers = usersList.filter(u => u.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Admin Header */}
      <div className="bg-slate-900 pt-10 pb-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-violet-600/20 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-end gap-6">
                <div>
                    <div className="flex items-center gap-2 text-violet-400 text-sm font-bold uppercase tracking-wider mb-2">
                        <Shield size={14} /> Admin Control Panel
                    </div>
                    <h1 className="text-4xl font-bold text-white mb-1">System Overview</h1>
                    <p className="text-slate-400">Manage users, monitor revenue, and track system health.</p>
                </div>
                <div className="flex gap-2">
                    <Button 
                        onClick={() => setActiveTab('overview')}
                        className={`${activeTab === 'overview' ? 'bg-white/10 text-white' : 'bg-transparent text-slate-400 hover:text-white'} border-none`}
                    >Overview</Button>
                    <Button 
                        onClick={() => setActiveTab('sales')}
                        className={`${activeTab === 'sales' ? 'bg-white/10 text-white' : 'bg-transparent text-slate-400 hover:text-white'} border-none`}
                    >Sales Reports</Button>
                    <Button 
                        onClick={() => setActiveTab('users')}
                        className={`${activeTab === 'users' ? 'bg-white/10 text-white' : 'bg-transparent text-slate-400 hover:text-white'} border-none`}
                    >User Management</Button>
                </div>
            </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
            {[
                { label: 'Company Total Sales', val: `$${companyTotalSales.toLocaleString()}`, icon: <DollarSign size={20} />, color: 'bg-emerald-500', trend: '+8%' },
                { label: 'Active MRs', val: '142', icon: <Users size={20} />, color: 'bg-blue-500', trend: '+12' },
                { label: 'Pharmacies', val: '850', icon: <Activity size={20} />, color: 'bg-cyan-500', trend: '+45' },
                { label: 'System Health', val: '99.9%', icon: <Shield size={20} />, color: 'bg-violet-500', trend: 'Stable' },
            ].map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-xl shadow-slate-900/5 border border-slate-100 flex items-center justify-between group hover:-translate-y-1 transition-transform">
                    <div>
                        <p className="text-sm font-medium text-slate-500 mb-1">{stat.label}</p>
                        <h3 className="text-2xl font-bold text-slate-900">{stat.val}</h3>
                        <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full mt-2 inline-block">{stat.trend}</span>
                    </div>
                    <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center text-white shadow-lg opacity-80 group-hover:opacity-100 transition-opacity`}>
                        {stat.icon}
                    </div>
                </div>
            ))}
        </div>

        {/* Sales Reports Tab */}
        {activeTab === 'sales' && (
             <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2"><BarChart2 size={20}/> Sales Reports</h3>
                    <div className="flex gap-3">
                         <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                            <input 
                                type="text" 
                                placeholder="Search by MR or Date..." 
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 text-sm w-64"
                            />
                        </div>
                        <Button onClick={handleExportSales} className="bg-violet-600 hover:bg-violet-500 text-white gap-2">
                            <Download size={18}/> Export PDF
                        </Button>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-xs">
                            <tr>
                                <th className="px-6 py-4">Date</th>
                                <th className="px-6 py-4">MR Name</th>
                                <th className="px-6 py-4">Daily Sales Amount</th>
                                <th className="px-6 py-4">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {filteredSales.map((item) => (
                                <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-slate-900">{item.date}</td>
                                    <td className="px-6 py-4 text-slate-600">{item.mrName}</td>
                                    <td className="px-6 py-4 font-bold text-violet-600">${item.amount.toFixed(2)}</td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700">
                                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                            {item.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        )}

        {/* Content Area Based on Tab */}
        {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-lg text-slate-900">Regional Sales Performance</h3>
                        <select className="bg-slate-50 border-none text-xs font-bold text-slate-500 rounded-lg p-2 outline-none">
                            <option>Last 30 Days</option>
                            <option>Last Quarter</option>
                        </select>
                    </div>
                    {/* Fake Chart */}
                    <div className="h-64 flex items-end justify-between gap-4 px-2">
                         {[65, 45, 78, 52, 90, 35, 60, 85].map((h, i) => (
                             <div key={i} className="w-full bg-violet-100 rounded-t-lg relative group">
                                 <div 
                                    style={{ height: `${h}%` }} 
                                    className="absolute bottom-0 w-full bg-violet-600 rounded-t-lg transition-all duration-500 group-hover:bg-violet-500"
                                 ></div>
                             </div>
                         ))}
                    </div>
                    <div className="flex justify-between mt-4 text-xs font-bold text-slate-400 uppercase">
                        <span>North</span><span>South</span><span>East</span><span>West</span><span>Central</span><span>Global</span><span>Direct</span><span>Online</span>
                    </div>
                </div>

                <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                    <h3 className="font-bold text-lg text-slate-900 mb-6">Pending Approvals</h3>
                    <div className="space-y-4">
                        {approvals.length === 0 ? (
                            <p className="text-sm text-slate-500 text-center py-4">No pending approvals.</p>
                        ) : (
                            approvals.map((item) => (
                                <div key={item.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                                    <div>
                                        <h4 className="font-bold text-slate-900 text-sm">{item.name}</h4>
                                        <p className="text-xs text-slate-500">{item.role}</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <button 
                                            onClick={() => handleApprove(item.id, item.name)}
                                            className="p-1.5 bg-emerald-100 text-emerald-600 rounded-lg hover:bg-emerald-200 transition-colors"
                                        >
                                            <CheckCircle size={16}/>
                                        </button>
                                        <button 
                                            onClick={() => handleReject(item.id, item.name)}
                                            className="p-1.5 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                                        >
                                            <XCircle size={16}/>
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                    <Button variant="outline" className="w-full mt-6 text-xs">View All Approvals</Button>
                </div>
            </div>
        )}

        {activeTab === 'users' && (
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <h3 className="font-bold text-lg text-slate-900">User Directory</h3>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                            type="text" 
                            placeholder="Search users..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 text-sm w-64"
                        />
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-xs">
                            <tr>
                                <th className="px-6 py-4">Name</th>
                                <th className="px-6 py-4">Role</th>
                                <th className="px-6 py-4">Region</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Joined</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {filteredUsers.map((u) => (
                                <tr key={u.id} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="px-6 py-4 font-bold text-slate-900">{u.name}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-block px-2 py-0.5 rounded text-xs font-bold ${u.role === 'MR' ? 'bg-blue-100 text-blue-700' : 'bg-cyan-100 text-cyan-700'}`}>{u.role}</span>
                                    </td>
                                    <td className="px-6 py-4 text-slate-600">{u.region}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-bold ${
                                            u.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 
                                            u.status === 'Pending' ? 'bg-amber-50 text-amber-700' : 
                                            'bg-red-50 text-red-700'
                                        }`}>
                                            <span className={`w-1.5 h-1.5 rounded-full ${
                                                 u.status === 'Active' ? 'bg-emerald-500' : 
                                                 u.status === 'Pending' ? 'bg-amber-500' : 
                                                 'bg-red-500'
                                            }`}></span>
                                            {u.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-slate-500">{u.joined}</td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button 
                                                onClick={() => handleEditUser(u.id)}
                                                className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg" 
                                                title="Edit User"
                                            >
                                                <Edit size={16}/>
                                            </button>
                                            <button 
                                                onClick={() => handleDeleteUser(u.id, u.name)}
                                                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg" 
                                                title="Delete User"
                                            >
                                                <Trash2 size={16}/>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        )}

        {activeTab === 'activity' && (
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
                <h3 className="font-bold text-lg text-slate-900 mb-6">System Activity Logs</h3>
                <div className="relative border-l-2 border-slate-100 pl-8 space-y-8">
                    {activities.map((log, i) => (
                        <div key={i} className="relative">
                            <div className={`absolute -left-[41px] w-6 h-6 rounded-full border-4 border-white shadow-sm flex items-center justify-center ${
                                log.type === 'system' ? 'bg-slate-400' : 
                                log.type === 'order' ? 'bg-emerald-500' : 
                                log.type === 'update' ? 'bg-blue-500' : 'bg-violet-500'
                            }`}></div>
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-slate-50 p-4 rounded-xl">
                                <div>
                                    <p className="font-bold text-slate-900 text-sm">{log.action}</p>
                                    <p className="text-xs text-slate-500">by <span className="font-semibold text-slate-700">{log.user}</span></p>
                                </div>
                                <span className="text-xs font-mono text-slate-400 mt-2 sm:mt-0">{log.time}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )}

      </div>
    </div>
  );
};