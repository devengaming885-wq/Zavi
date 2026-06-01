/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Shield } from 'lucide-react';
import Hero from './components/Hero';
import Mission from './components/Mission';
import Verticals from './components/Verticals';
import Values from './components/Values';
import ScrollVehicle from './components/ScrollVehicle';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-emerald-200 selection:text-emerald-900">
      {/* Navigation App Navigation / Header Mock */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="h-8 w-8 rounded-lg bg-slate-900 border border-slate-800 text-white flex items-center justify-center group-hover:bg-gradient-to-tr from-blue-600 to-emerald-500 transition-colors duration-300">
              <Shield size={18} strokeWidth={2.5} />
            </div>
            <span className="font-extrabold text-xl tracking-tight text-slate-900">
              Zavi<span className="text-slate-500 font-light">Global</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#" className="hover:text-blue-600 transition-colors">Our Verticals</a>
            <a href="#" className="text-blue-600">About Us</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Careers</a>
            <a href="#" className="px-5 py-2.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition-colors">
              Get in touch
            </a>
          </div>
        </div>
      </nav>

      <main>
        <Hero />
        <Mission />
        <Verticals />
        <Values />
      </main>
      
      <ScrollVehicle />

      <footer className="bg-slate-950 py-12 px-6 sm:px-12 lg:px-24 border-t border-slate-900 text-center text-slate-500 text-sm font-light">
        <p>© {new Date().getFullYear()} Zavi Global (ZG Ventures). All rights reserved.</p>
      </footer>
    </div>
  );
}
