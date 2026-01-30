import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-4 group">
               {/* Premium Logo Icon (Small version for Footer) */}
              <div className="relative w-9 h-9 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-tr from-teal-600 to-cyan-600 rounded-lg shadow-lg shadow-teal-500/30"></div>
                 <div className="absolute inset-[1px] rounded-[7px] border border-white/20 pointer-events-none"></div>
                <Activity size={18} className="text-white relative z-10" strokeWidth={2.5} />
              </div>
              <span className="font-bold text-xl text-white tracking-tight group-hover:text-teal-400 transition-colors">PharmaMed</span>
            </Link>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              A digital Pharmacy MR Sales Platform bridging the gap between Medical Representatives and Pharmacies with modern technology.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-teal-600 hover:text-white transition-all duration-300"><Linkedin size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-teal-600 hover:text-white transition-all duration-300"><Twitter size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-teal-600 hover:text-white transition-all duration-300"><Facebook size={18} /></a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">Platform</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/features" className="hover:text-teal-400 transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-teal-500 rounded-full"></span> Features</Link></li>
              <li><Link to="/for-mrs" className="hover:text-teal-400 transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-teal-500 rounded-full"></span> For Medical Reps</Link></li>
              <li><Link to="/for-pharmacies" className="hover:text-teal-400 transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-teal-500 rounded-full"></span> For Pharmacies</Link></li>
              <li><Link to="/features" className="hover:text-teal-400 transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-teal-500 rounded-full"></span> Product Modules</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">Company</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/about" className="hover:text-teal-400 transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-teal-500 rounded-full"></span> About Us</Link></li>
              <li><Link to="/contact" className="hover:text-teal-400 transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-teal-500 rounded-full"></span> Contact</Link></li>
              <li><Link to="/contact" className="hover:text-teal-400 transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-teal-500 rounded-full"></span> Support</Link></li>
              <li><Link to="/contact" className="hover:text-teal-400 transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-teal-500 rounded-full"></span> Careers</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">Contact</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3 group">
                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center flex-shrink-0 group-hover:bg-teal-600 transition-colors">
                    <MapPin size={16} className="text-teal-400 group-hover:text-white" />
                </div>
                <span className="mt-1.5">123 Pharma Tech Park,<br/>Innovation Blvd, NY 10010</span>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center flex-shrink-0 group-hover:bg-teal-600 transition-colors">
                    <Phone size={16} className="text-teal-400 group-hover:text-white" />
                </div>
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center flex-shrink-0 group-hover:bg-teal-600 transition-colors">
                    <Mail size={16} className="text-teal-400 group-hover:text-white" />
                </div>
                <span>support@pharmamed.com</span>
              </li>
            </ul>
          </div>

        </div>
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} PharmaMed. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};