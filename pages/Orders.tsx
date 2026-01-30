import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Search, Plus, Check, X, Trash2, Eye, Package, Download, Filter, MoreHorizontal, ChevronDown, Loader2 } from 'lucide-react';
import { Button } from '../components/Button';
import { Navigate } from 'react-router-dom';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

interface Order {
  id: string;
  customer: string;
  date: string;
  amount: number;
  status: 'Pending' | 'Processing' | 'Completed' | 'Cancelled';
  items: number;
}

export const Orders: React.FC = () => {
  const { user } = useAuth();
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  
  // New Order Modal States
  const [isNewOrderOpen, setIsNewOrderOpen] = useState(false);
  const [newOrderData, setNewOrderData] = useState({ customer: '', amount: '', items: '' });
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);
  
  // Protect Route
  if (!user) {
     return <Navigate to="/" replace />;
  }

  const [orders, setOrders] = useState<Order[]>([
    { id: '#ORD-7829', customer: 'City Health Rx', date: 'Oct 24, 2023', amount: 1250.00, status: 'Pending', items: 12 },
    { id: '#ORD-7828', customer: 'MediCare Plus', date: 'Oct 23, 2023', amount: 850.50, status: 'Processing', items: 5 },
    { id: '#ORD-7827', customer: 'Green Cross Pharmacy', date: 'Oct 23, 2023', amount: 2340.00, status: 'Completed', items: 24 },
    { id: '#ORD-7826', customer: 'Downtown Drugs', date: 'Oct 22, 2023', amount: 120.00, status: 'Cancelled', items: 2 },
    { id: '#ORD-7825', customer: 'Wellness Corner', date: 'Oct 21, 2023', amount: 450.00, status: 'Completed', items: 8 },
  ]);

  const handleStatusChange = (id: string, newStatus: Order['status']) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus } : o));
  };

  const handleDelete = (id: string) => {
    if(window.confirm('Are you sure you want to delete this order?')) {
        setOrders(orders.filter(o => o.id !== id));
        setSelectedRows(selectedRows.filter(rowId => rowId !== id));
    }
  };

  const handleSelectRow = (id: string) => {
    if (selectedRows.includes(id)) {
        setSelectedRows(selectedRows.filter(rowId => rowId !== id));
    } else {
        setSelectedRows([...selectedRows, id]);
    }
  };

  const handleSelectAll = () => {
      if (selectedRows.length === filteredOrders.length) {
          setSelectedRows([]);
      } else {
          setSelectedRows(filteredOrders.map(o => o.id));
      }
  };
  
  const handleExportPDF = () => {
      const doc = new jsPDF();
      doc.text("PharmaMed Order Report", 14, 16);
      doc.setFontSize(10);
      doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 22);

      const tableColumn = ["Order ID", "Customer", "Date", "Items", "Amount", "Status"];
      const tableRows = filteredOrders.map(order => [
          order.id,
          order.customer,
          order.date,
          order.items,
          `$${order.amount.toFixed(2)}`,
          order.status
      ]);

      autoTable(doc, {
          head: [tableColumn],
          body: tableRows,
          startY: 30,
          theme: 'grid',
          headStyles: { fillColor: [37, 99, 235] }
      });

      doc.save(`orders_report_${new Date().getTime()}.pdf`);
  };

  const getOrderItems = (orderId: string) => [
      { name: 'Amoxicillin 500mg', qty: 100, price: 5.50 },
      { name: 'Paracetamol 650mg', qty: 500, price: 2.00 },
      { name: 'Cetirizine 10mg', qty: 200, price: 3.50 },
      { name: 'Vitamin D3 60k', qty: 50, price: 12.00 },
  ];

  const handleDownloadInvoice = (order: Order) => {
      const doc = new jsPDF();
      
      // Invoice Header
      doc.setFontSize(22);
      doc.setTextColor(37, 99, 235); // Blue
      doc.text("INVOICE", 14, 20);
      
      // Order Details
      doc.setFontSize(10);
      doc.setTextColor(0, 0, 0);
      doc.text(`Invoice #: ${order.id}`, 14, 35);
      doc.text(`Date: ${order.date}`, 14, 40);
      doc.text(`Customer: ${order.customer}`, 14, 45);
      doc.text(`Status: ${order.status}`, 14, 50);
      
      // Items Table
      const items = getOrderItems(order.id);
      const tableColumn = ["Product", "Qty", "Price", "Total"];
      const tableRows = items.map(item => [
          item.name,
          item.qty,
          `$${item.price.toFixed(2)}`,
          `$${(item.qty * item.price).toFixed(2)}`
      ]);
      
      autoTable(doc, {
          head: [tableColumn],
          body: tableRows,
          startY: 60,
          theme: 'grid',
          headStyles: { fillColor: [37, 99, 235] }
      });
      
      // Total
      const finalY = (doc as any).lastAutoTable.finalY || 60;
      doc.setFontSize(12);
      doc.setFont("helvetica", "bold");
      doc.text(`Total Amount: $${order.amount.toFixed(2)}`, 14, finalY + 15);
      
      doc.save(`invoice_${order.id}.pdf`);
  };

  const handleCreateOrder = (e: React.FormEvent) => {
      e.preventDefault();
      setIsSubmittingOrder(true);
      
      setTimeout(() => {
          const newOrder: Order = {
              id: `#ORD-${Math.floor(1000 + Math.random() * 9000)}`,
              customer: newOrderData.customer || 'New Customer',
              date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
              amount: parseFloat(newOrderData.amount) || 0,
              items: parseInt(newOrderData.items) || 0,
              status: 'Pending'
          };
          
          setOrders([newOrder, ...orders]);
          setIsSubmittingOrder(false);
          setIsNewOrderOpen(false);
          setNewOrderData({ customer: '', amount: '', items: '' });
      }, 1000);
  };

  const filteredOrders = orders.filter(order => {
    const matchesFilter = filter === 'All' || order.status === filter;
    const matchesSearch = order.customer.toLowerCase().includes(searchTerm.toLowerCase()) || order.id.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <div className="bg-slate-900 pt-10 pb-20 relative overflow-hidden">
         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
             <div className="flex justify-between items-center">
                 <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Order Management</h1>
                    <p className="text-slate-400">Manage and track all pharmacy orders.</p>
                 </div>
                 <div className="flex gap-3">
                    <Button onClick={handleExportPDF} variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20">
                        <Download size={18} className="mr-2" /> Export PDF
                    </Button>
                    <Button onClick={() => setIsNewOrderOpen(true)} className="bg-blue-600 hover:bg-blue-500 border-none shadow-lg shadow-blue-500/30 gap-2">
                        <Plus size={18} /> New Order
                    </Button>
                 </div>
             </div>
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        
        {/* Filters and Search Bar */}
        <div className="bg-white rounded-2xl shadow-xl shadow-blue-900/5 border border-slate-100 p-4 mb-8 flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar">
            {['All', 'Pending', 'Processing', 'Completed', 'Cancelled'].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 whitespace-nowrap border ${
                  filter === status 
                    ? 'bg-slate-900 text-white border-slate-900 shadow-md' 
                    : 'bg-white text-slate-500 border-slate-100 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
          
          <div className="relative w-full md:w-96 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Search by ID or Pharmacy..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50 focus:bg-white"
            />
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100 text-xs font-bold tracking-wider text-slate-500 uppercase">
                  <th className="px-6 py-5 w-10">
                    <input 
                        type="checkbox" 
                        checked={selectedRows.length === filteredOrders.length && filteredOrders.length > 0}
                        onChange={handleSelectAll}
                        className="rounded-md border-slate-300 text-blue-600 focus:ring-blue-500 w-4 h-4 cursor-pointer"
                    />
                  </th>
                  <th className="px-6 py-5">Order ID</th>
                  <th className="px-6 py-5">Pharmacy / Customer</th>
                  <th className="px-6 py-5">Date</th>
                  <th className="px-6 py-5">Items</th>
                  <th className="px-6 py-5">Total Amount</th>
                  <th className="px-6 py-5">Status</th>
                  <th className="px-6 py-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredOrders.length > 0 ? (
                    filteredOrders.map((order) => (
                    <tr key={order.id} className={`hover:bg-blue-50/30 transition-colors group ${selectedRows.includes(order.id) ? 'bg-blue-50/50' : ''}`}>
                        <td className="px-6 py-4">
                            <input 
                                type="checkbox" 
                                checked={selectedRows.includes(order.id)}
                                onChange={() => handleSelectRow(order.id)}
                                className="rounded-md border-slate-300 text-blue-600 focus:ring-blue-500 w-4 h-4 cursor-pointer"
                            />
                        </td>
                        <td className="px-6 py-4 font-bold text-slate-900">{order.id}</td>
                        <td className="px-6 py-4">
                            <div className="font-bold text-slate-700">{order.customer}</div>
                        </td>
                        <td className="px-6 py-4 text-slate-500 font-medium text-sm">{order.date}</td>
                        <td className="px-6 py-4 text-slate-500 font-medium text-sm">{order.items} items</td>
                        <td className="px-6 py-4 font-bold text-slate-900">${order.amount.toFixed(2)}</td>
                        <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                            order.status === 'Completed' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                            order.status === 'Pending' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                            order.status === 'Processing' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                            'bg-red-50 text-red-700 border-red-100'
                        }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${
                                    order.status === 'Completed' ? 'bg-emerald-500' :
                                    order.status === 'Pending' ? 'bg-amber-500' :
                                    order.status === 'Processing' ? 'bg-blue-500' :
                                    'bg-red-500'
                            }`}></span>
                            {order.status}
                        </span>
                        </td>
                        <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                             <button 
                                onClick={() => setSelectedOrder(order)}
                                className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" 
                                title="View Details"
                            >
                            <Eye size={18} />
                            </button>
                            {order.status === 'Pending' && (
                                <>
                                    <button 
                                        onClick={() => handleStatusChange(order.id, 'Processing')}
                                        className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors" 
                                        title="Approve"
                                    >
                                        <Check size={18} />
                                    </button>
                                </>
                            )}
                            <button 
                                onClick={() => handleDelete(order.id)}
                                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" 
                                title="Delete"
                            >
                            <Trash2 size={18} />
                            </button>
                        </div>
                        </td>
                    </tr>
                    ))
                ) : (
                    <tr>
                        <td colSpan={8} className="px-6 py-20 text-center">
                            <div className="flex flex-col items-center justify-center text-slate-400">
                                <Package size={48} className="mb-4 opacity-50"/>
                                <p className="text-lg font-medium">No orders found.</p>
                                <p className="text-sm">Try adjusting your search or filters.</p>
                            </div>
                        </td>
                    </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 flex items-center justify-between text-sm text-slate-500">
            <span>Showing <span className="font-bold text-slate-900">{filteredOrders.length}</span> orders</span>
            <div className="flex gap-2">
                <Button variant="outline" size="sm" disabled className="bg-white">Previous</Button>
                <Button variant="outline" size="sm" disabled className="bg-white">Next</Button>
            </div>
          </div>
        </div>
      </div>

      {/* New Order Modal */}
      {isNewOrderOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsNewOrderOpen(false)}></div>
              <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in-up">
                  <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                      <h3 className="text-xl font-bold text-slate-900">Create New Order</h3>
                      <button onClick={() => setIsNewOrderOpen(false)} className="text-slate-400 hover:text-slate-600 p-1">
                          <X size={20} />
                      </button>
                  </div>
                  <form onSubmit={handleCreateOrder} className="p-6 space-y-4">
                      <div>
                          <label className="block text-sm font-bold text-slate-700 mb-1">Pharmacy / Customer Name</label>
                          <input 
                            type="text" 
                            required
                            className="w-full rounded-xl border border-slate-300 p-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                            placeholder="e.g. City Health Rx"
                            value={newOrderData.customer}
                            onChange={e => setNewOrderData({...newOrderData, customer: e.target.value})}
                          />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1">Total Items</label>
                            <input 
                                type="number" 
                                required
                                min="1"
                                className="w-full rounded-xl border border-slate-300 p-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                                placeholder="0"
                                value={newOrderData.items}
                                onChange={e => setNewOrderData({...newOrderData, items: e.target.value})}
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1">Total Amount ($)</label>
                            <input 
                                type="number" 
                                required
                                min="0"
                                step="0.01"
                                className="w-full rounded-xl border border-slate-300 p-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                                placeholder="0.00"
                                value={newOrderData.amount}
                                onChange={e => setNewOrderData({...newOrderData, amount: e.target.value})}
                            />
                          </div>
                      </div>
                      <Button type="submit" className="w-full mt-2" disabled={isSubmittingOrder}>
                          {isSubmittingOrder ? <Loader2 className="animate-spin" size={20} /> : 'Create Order'}
                      </Button>
                  </form>
              </div>
          </div>
      )}

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setSelectedOrder(null)}></div>
          <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden animate-fade-in-up">
            <div className="p-6 border-b border-slate-100 flex justify-between items-start bg-slate-50/50">
              <div>
                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                    <Package size={20} />
                  </div>
                  Order Details {selectedOrder.id}
                </h3>
                <p className="text-slate-500 text-sm mt-1 ml-11">{selectedOrder.customer} • {selectedOrder.date}</p>
              </div>
              <button onClick={() => setSelectedOrder(null)} className="text-slate-400 hover:text-slate-600 bg-white rounded-full p-2 hover:bg-slate-100 transition-colors border border-slate-100">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-0">
               <div className="px-8 py-5 flex justify-between items-center border-b border-slate-100">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${
                    selectedOrder.status === 'Completed' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                    selectedOrder.status === 'Pending' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                    selectedOrder.status === 'Processing' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                    'bg-red-50 text-red-700 border-red-200'
                  }`}>
                    Status: {selectedOrder.status}
                  </span>
                  <div className="text-sm font-medium text-slate-500">
                    Total Items: {selectedOrder.items}
                  </div>
               </div>

               <div className="max-h-[300px] overflow-y-auto">
                 <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-500 font-semibold sticky top-0 shadow-sm text-xs uppercase tracking-wide">
                        <tr>
                            <th className="px-8 py-3">Product</th>
                            <th className="px-8 py-3 text-right">Qty</th>
                            <th className="px-8 py-3 text-right">Price</th>
                            <th className="px-8 py-3 text-right">Total</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {getOrderItems(selectedOrder.id).map((item, idx) => (
                            <tr key={idx}>
                                <td className="px-8 py-4 font-medium text-slate-900">{item.name}</td>
                                <td className="px-8 py-4 text-right text-slate-600">{item.qty}</td>
                                <td className="px-8 py-4 text-right text-slate-600">${item.price.toFixed(2)}</td>
                                <td className="px-8 py-4 text-right font-bold text-slate-900">${(item.qty * item.price).toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                 </table>
               </div>
            </div>

            <div className="p-6 bg-slate-50/50 border-t border-slate-100 flex justify-between items-center">
                <div className="text-sm text-slate-500">
                   * Generated invoice copy
                </div>
                <div className="text-xl font-bold text-slate-900">
                    Total: <span className="text-blue-600">${selectedOrder.amount.toFixed(2)}</span>
                </div>
            </div>
            
            <div className="p-6 border-t border-slate-100 flex justify-end gap-3 bg-white">
                <Button variant="outline" onClick={() => setSelectedOrder(null)}>Close</Button>
                <Button onClick={() => handleDownloadInvoice(selectedOrder)} className="gap-2 shadow-lg shadow-blue-500/20"><Download size={16}/> Download Invoice</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};