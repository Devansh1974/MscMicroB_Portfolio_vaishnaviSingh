import React from 'react';
import { Microscope, ArrowUp } from 'lucide-react';
import { Link } from 'react-scroll';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 relative border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-900/50 rounded-lg text-blue-400">
              <Microscope size={24} />
            </div>
            <span className="font-bold text-xl tracking-tight text-white">
              Vaishnavi<span className="text-blue-400">Singh</span>
            </span>
          </div>

          <div className="text-center md:text-left text-sm font-medium">
            <p>&copy; {new Date().getFullYear()} Vaishnavi Singh. All rights reserved.</p>
            <p className="mt-1 text-slate-500">Microbiology Graduate & Researcher</p>
          </div>

          <Link
            to="home"
            spy={true}
            smooth={true}
            offset={-100}
            duration={500}
            className="p-3 bg-slate-800 rounded-xl hover:bg-blue-600 hover:text-white transition-all cursor-pointer shadow-lg"
          >
            <ArrowUp size={24} />
          </Link>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;
