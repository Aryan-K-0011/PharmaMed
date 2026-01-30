import React, { useState } from 'react';
import { Button } from '../components/Button';
import { Mail, Phone, MapPin, MessageCircle, Send, CheckCircle, Globe, Clock, ArrowRight } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
      
      // Reset status after 5 seconds
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };

  const toggleFaq = (index: number) => {
      setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header Section */}
      <div className="bg-slate-900 pt-20 pb-40 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 animate-fade-in-up">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Let's Connect</h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            We'd love to hear from you. Our team is always here to chat.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 pb-20 relative z-20 flex-grow w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Contact Info Card */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-slate-900 text-white rounded-3xl p-8 shadow-2xl border border-slate-700 relative overflow-hidden h-full flex flex-col">
               <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"></div>
               
               <h3 className="text-2xl font-bold mb-8 relative z-10">Contact Information</h3>
               
               <div className="space-y-8 flex-grow relative z-10">
                   <div className="flex items-start gap-4 group">
                       <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center group-hover:bg-blue-600 transition-colors duration-300">
                           <Phone size={20} className="text-blue-300 group-hover:text-white"/>
                       </div>
                       <div>
                           <p className="text-xs text-slate-400 uppercase tracking-wider font-bold mb-1">Call Us</p>
                           <p className="font-semibold text-lg">+1 (555) 123-4567</p>
                           <p className="text-sm text-slate-400">Mon-Fri, 9am-6pm EST</p>
                       </div>
                   </div>

                   <div className="flex items-start gap-4 group">
                       <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center group-hover:bg-cyan-600 transition-colors duration-300">
                           <Mail size={20} className="text-cyan-300 group-hover:text-white"/>
                       </div>
                       <div>
                           <p className="text-xs text-slate-400 uppercase tracking-wider font-bold mb-1">Email Us</p>
                           <p className="font-semibold text-lg">support@pharmamed.com</p>
                           <p className="text-sm text-slate-400">24/7 Digital Support</p>
                       </div>
                   </div>

                   <div className="flex items-start gap-4 group">
                       <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center group-hover:bg-emerald-600 transition-colors duration-300">
                           <MapPin size={20} className="text-emerald-300 group-hover:text-white"/>
                       </div>
                       <div>
                           <p className="text-xs text-slate-400 uppercase tracking-wider font-bold mb-1">Visit HQ</p>
                           <p className="font-semibold text-lg">123 Pharma Tech Park</p>
                           <p className="text-sm text-slate-400">Innovation Blvd, NY 10010</p>
                       </div>
                   </div>
               </div>

               {/* Map Placeholder */}
               <div className="mt-8 relative h-40 w-full rounded-2xl overflow-hidden group cursor-pointer border border-slate-700">
                    <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" alt="Map" className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <span className="flex items-center gap-2 text-sm font-bold"><MapPin size={16}/> View on Google Maps</span>
                    </div>
               </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white rounded-3xl shadow-xl p-8 lg:p-12 border border-slate-100 relative">
            {status === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center animate-fade-in-up py-20">
                <div className="w-24 h-24 bg-gradient-to-tr from-green-400 to-emerald-600 text-white rounded-full flex items-center justify-center mb-6 shadow-lg shadow-green-500/30">
                  <CheckCircle size={48} />
                </div>
                <h3 className="text-3xl font-bold text-slate-900 mb-4">Message Sent!</h3>
                <p className="text-slate-600 max-w-md text-lg">Thank you for reaching out. Our team will review your message and get back to you within 24 hours.</p>
                <Button 
                  onClick={() => setStatus('idle')} 
                  variant="outline" 
                  className="mt-8"
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                   <h2 className="text-2xl font-bold text-slate-900">Send us a message</h2>
                   <p className="text-slate-500 mt-2">Fill out the form below and we'll start a conversation.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="group">
                    <label htmlFor="name" className="block text-sm font-bold text-slate-700 mb-2 transition-colors group-focus-within:text-blue-600">Full Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full rounded-xl border-slate-200 bg-slate-50 p-4 font-medium outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400" 
                      placeholder="Dr. John Doe" 
                    />
                  </div>
                  <div className="group">
                    <label htmlFor="email" className="block text-sm font-bold text-slate-700 mb-2 transition-colors group-focus-within:text-blue-600">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full rounded-xl border-slate-200 bg-slate-50 p-4 font-medium outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400" 
                      placeholder="john@example.com" 
                    />
                  </div>
                </div>

                <div className="group">
                  <label htmlFor="subject" className="block text-sm font-bold text-slate-700 mb-2 transition-colors group-focus-within:text-blue-600">Subject</label>
                  <select 
                    id="subject" 
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full rounded-xl border-slate-200 bg-slate-50 p-4 font-medium outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all cursor-pointer"
                  >
                    <option>General Inquiry</option>
                    <option>Technical Support</option>
                    <option>Sales & Pricing</option>
                    <option>Partnership</option>
                  </select>
                </div>

                <div className="group">
                  <label htmlFor="message" className="block text-sm font-bold text-slate-700 mb-2 transition-colors group-focus-within:text-blue-600">Message</label>
                  <textarea 
                    id="message" 
                    rows={5} 
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full rounded-xl border-slate-200 bg-slate-50 p-4 font-medium outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none placeholder:text-slate-400" 
                    placeholder="Tell us about your needs..."
                  ></textarea>
                </div>

                <div className="flex items-center justify-end">
                    <Button 
                    type="submit" 
                    size="lg"
                    className="w-full md:w-auto px-10 h-14 shadow-xl shadow-blue-500/20" 
                    disabled={status === 'submitting'}
                    >
                    {status === 'submitting' ? (
                        <span className="flex items-center gap-2">
                        <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        Sending...
                        </span>
                    ) : (
                        <span className="flex items-center gap-2">
                        Send Message <ArrowRight size={20} />
                        </span>
                    )}
                    </Button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-20">
             <div className="text-center mb-12">
                 <h2 className="text-3xl font-bold text-slate-900">Frequently Asked Questions</h2>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {[
                  { q: "Is PharmaMed free for Pharmacies?", a: "Yes, the basic version of PharmaMed is completely free for independent pharmacies to manage orders and inventory. We charge a small transaction fee on bulk orders processed through the platform." },
                  { q: "How secure is my data?", a: "We use bank-grade AES-256 encryption. Your data is stored on secure cloud servers compliant with HIPAA and GDPR regulations." },
                  { q: "Does the app work offline?", a: "Yes! Our MR app has a robust offline mode. You can log visits and take orders without internet, and it syncs automatically when you're back online." },
                  { q: "Can I integrate with my existing ERP?", a: "Absolutely. PharmaMed offers API integrations with major ERP systems like SAP, Oracle, and Tally for seamless data flow." }
                ].map((faq, i) => (
                    <div 
                        key={i} 
                        className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden cursor-pointer ${activeFaq === i ? 'border-blue-500 ring-4 ring-blue-500/5 shadow-lg' : 'border-slate-200 hover:border-blue-300'}`}
                        onClick={() => toggleFaq(i)}
                    >
                        <div className="p-6 flex justify-between items-center">
                            <h4 className="font-bold text-slate-900">{faq.q}</h4>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center bg-slate-50 transition-transform ${activeFaq === i ? 'rotate-180 bg-blue-50 text-blue-600' : 'text-slate-400'}`}>
                                <svg width="12" height="8" viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 1L6 6L11 1"/></svg>
                            </div>
                        </div>
                        <div className={`px-6 text-slate-600 text-sm leading-relaxed overflow-hidden transition-all duration-300 ${activeFaq === i ? 'max-h-40 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}>
                            {faq.a}
                        </div>
                    </div>
                ))}
             </div>
        </div>
      </div>
    </div>
  );
};