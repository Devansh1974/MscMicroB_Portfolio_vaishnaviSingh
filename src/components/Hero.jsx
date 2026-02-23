import React from 'react';
import { motion } from 'framer-motion';
import { Download, ArrowRight, Linkedin } from 'lucide-react';
import { Link } from 'react-scroll';

const Hero = () => {
  return (
    <section id="home" className="min-h-[90vh] pt-24 md:pt-32 pb-16 flex items-center bg-slate-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-100 opacity-50 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-teal-100 opacity-50 blur-3xl"></div>
      
      {/* Decorative Microbes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ y: [0, -20, 0], x: [0, 10, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-[10%] w-16 h-8 rounded-[40px] border-4 border-teal-200/40 bg-teal-100/20 backdrop-blur-md hidden md:block"
        />
        <motion.div 
          animate={{ y: [0, 30, 0], x: [0, -15, 0], rotate: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 right-[25%] w-12 h-12 rounded-full border-4 border-blue-200/40 bg-blue-100/20 backdrop-blur-md hidden md:block"
        />
        <motion.div 
          animate={{ y: [0, -40, 0], x: [0, -20, 0], rotate: [0, 45, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-1/2 left-1/4 w-10 h-10 rounded-[20px_20px_10px_10px] border-4 border-indigo-200/30 bg-indigo-100/10 backdrop-blur-md hidden md:block"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center md:text-left"
          >
            <div className="inline-block px-4 py-2 rounded-full bg-blue-50 text-blue-600 font-semibold text-sm mb-6 border border-blue-100 shadow-sm">
              Microbiology Graduate & Researcher
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 mb-6 tracking-tight">
              Hi, I'm <span className="text-gradient">Vaishnavi Singh</span>
            </h1>
            
            <div className="mb-8 max-w-2xl mx-auto md:mx-0">
              <p className="text-xl text-slate-600 mb-4 leading-relaxed font-medium">
                Passionate about unraveling the microscopic world to drive biomedical innovations.
              </p>
              <p className="text-lg text-slate-500 leading-relaxed">
                Motivated Microbiology graduate seeking opportunities to apply practical lab skills, microbial analysis, and research abilities in academic or industrial settings. With hands-on experience in BSL-1 and BSL-2 environments, I specialize in cutting-edge molecular techniques to solve real-world diagnostic challenges.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row flex-wrap items-center gap-4 justify-center md:justify-start">
              <Link
                to="contact"
                spy={true}
                smooth={true}
                offset={-100}
                duration={500}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 cursor-pointer"
              >
                Hire Me
                <ArrowRight size={20} />
              </Link>
              
              <a 
                href="/assets/media__1771749078775.png"
                download="Vaishnavi_Singh_Resume.png"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white text-slate-700 hover:text-blue-600 font-semibold border-2 border-slate-200 hover:border-blue-200 transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                Download CV
                <Download size={20} />
              </a>

              <a 
                href="https://www.linkedin.com/in/vaishnavi-singh-925b79313/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#0A66C2] text-white hover:bg-[#084b8e] font-semibold transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#0A66C2]/30 cursor-pointer"
              >
                LinkedIn
                <Linkedin size={20} />
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 flex justify-center md:justify-end"
          >
            <div className="relative w-80 h-[28rem] md:w-[28rem] md:h-[34rem]">
              <div className="absolute inset-0 animate-morph bg-gradient-to-tr from-blue-400 to-teal-300 shadow-2xl transform rotate-3 scale-[1.03] md:scale-105"></div>
              <div className="absolute inset-0 animate-morph border-2 border-blue-400/30 transform -rotate-3 scale-105 md:scale-110"></div>
              <img 
                src="/assets/media__1771749130860.png" 
                alt="Vaishnavi Singh in Lab" 
                className="absolute inset-0 animate-morph w-full h-full object-cover object-[center_35%] border-[6px] border-white shadow-xl relative z-10"
              />
              
              {/* Floating badges */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="absolute -left-6 top-1/4 bg-white p-3 rounded-xl shadow-xl flex items-center gap-2 border border-slate-100 z-20"
              >
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">🧬</div>
                <div className="text-sm font-semibold text-slate-800">Molecular Bio</div>
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
                className="absolute -right-6 bottom-1/4 bg-white p-3 rounded-xl shadow-xl flex items-center gap-2 border border-slate-100 z-20"
              >
                <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 font-bold">🧫</div>
                <div className="text-sm font-semibold text-slate-800">Lab Tech</div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
