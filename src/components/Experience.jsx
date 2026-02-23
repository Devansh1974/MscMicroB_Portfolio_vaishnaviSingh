import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Beaker, CheckCircle2, Calendar, MapPin } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: "Dissertation Trainee",
      company: "CSIR-Central Drug Research Institute (CSIR-CDRI)",
      location: "Lucknow, India",
      duration: "4 Months",
      icon: <Beaker size={24} />,
      points: [
        "Completed a four-month dissertation in the area of molecular biology and drug research under the guidance of institute scientists.",
        "Performed laboratory techniques including bacterial culture, media preparation, plasmid isolation, PCR, and agarose gel electrophoresis.",
        "Gained practical exposure to protein analysis techniques such as SDS-PAGE and basic protein handling.",
        "Maintained proper documentation of experimental procedures and analyzed research data.",
        "Followed laboratory safety guidelines and standard operating procedures in a multidisciplinary research environment.",
        "Developed practical knowledge of molecular biology techniques and their application in drug discovery research."
      ]
    },
    {
      role: "Microbiology Intern",
      company: "Mahamaya Rajkiya Allopathic Medical College",
      location: "Ambedkar Nagar, U.P.",
      duration: "25-07-2025 to 24-08-2025",
      icon: <Briefcase size={24} />,
      points: [
        "Completed training in the Department of Microbiology, working in both BSL-1 and BSL-2 laboratories.",
        "Gained hands-on experience in molecular techniques including ELISA, PCR, Southern Blotting, and DNA Extraction.",
        "Performed essential microbiological techniques: media preparation, pouring, culture and subculture methods.",
        "Conducted AFB staining, fungal detection, and identification tests.",
        "Performed Biochemical and Diagnostic tests: HIV test, biochemical assays, and iodine test.",
        "Deepened understanding of laboratory safety, diagnostic procedures, and molecular-level investigations."
      ]
    }
  ];

  const [showAllGallery, setShowAllGallery] = useState(false);

  const galleryImages = [
    { src: "/assets/lab-sister.png", alt: "Microbiology Research", label: "Diagnostic Procedures", position: "object-[center_20%]" },
    { src: "/assets/media__1771749140151.jpg", alt: "Laboratory Work", label: "Practical Exposure", position: "object-top" },
    { src: "/assets/media__1771749147775.jpg", alt: "Molecular Investigation", label: "Microbial Analysis", position: "object-top" },
    { src: "/assets/gal1.jpg", alt: "Lab Team", label: "Team Collaboration", position: "object-center" },
    { src: "/assets/gal2.png", alt: "Culture Plate", label: "Bacterial Culture", position: "object-center" },
    { src: "/assets/gal3.png", alt: "Incubation", label: "Equipment Handling", position: "object-center" },
    { src: "/assets/gal4.png", alt: "Gel Electrophoresis Set", label: "Molecular Techniques", position: "object-center" },
    { src: "/assets/gal5.png", alt: "Sample Preparation", label: "Sample Processing", position: "object-center" },
  ];

  const displayedImages = showAllGallery ? galleryImages : galleryImages.slice(0, 4);

  return (
    <section id="experience" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative background circle */}
      <div className="absolute top-40 left-0 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4"
          >
            Work & Research Experience
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1.5 bg-blue-600 mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white rounded-3xl p-8 md:p-10 shadow-lg border border-slate-100 relative"
            >
              {/* Timeline dot style connection indicator */}
              <div className="absolute -left-3 md:-left-4 top-14 w-6 h-6 rounded-full bg-blue-100 border-4 border-white shadow-sm flex items-center justify-center opacity-0 md:opacity-100 hidden">
                <div className="w-2 h-2 rounded-full bg-blue-600"></div>
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 border-b border-slate-100 pb-6">
                <div className="flex items-center gap-5">
                  <div className="p-4 bg-gradient-to-br from-blue-50 to-teal-50 text-blue-600 rounded-2xl shadow-inner">
                    {exp.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-800">{exp.role}</h3>
                    <p className="text-lg text-slate-600 font-medium mt-1">{exp.company}</p>
                  </div>
                </div>
                
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-slate-500 bg-slate-50 px-4 py-2 rounded-lg font-medium self-start md:self-end">
                    <Calendar size={18} className="text-blue-500" />
                    {exp.duration}
                  </div>
                  <div className="flex items-center gap-2 text-slate-500 bg-slate-50 px-4 py-2 rounded-lg font-medium self-start md:self-end">
                    <MapPin size={18} className="text-teal-500" />
                    {exp.location}
                  </div>
                </div>
              </div>

              <ul className="space-y-4">
                {exp.points.map((point, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.3 + (i * 0.1) }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2 size={20} className="text-teal-500 shrink-0 mt-0.5" />
                    <span className="text-slate-600 text-lg leading-relaxed">{point}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Lab Activity Gallery */}
        <div className="mt-20">
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold text-slate-800">In The Lab</h3>
            <p className="text-slate-600 mt-2">Glimpses of practical molecular biology and microbiological work.</p>
          </div>
          
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {displayedImages.map((img, idx) => (
              <motion.div
                layout
                key={img.src}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="rounded-3xl overflow-hidden shadow-xl border-4 border-white h-80 relative group bg-white"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <img 
                  src={img.src} 
                  alt={img.alt} 
                  className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${img.position}`}
                />
                <div className="absolute bottom-4 left-6 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-white font-semibold">{img.label}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-12 flex justify-center">
            <button
              onClick={() => setShowAllGallery(!showAllGallery)}
              className="px-8 py-3 rounded-xl bg-slate-800 text-white font-semibold hover:bg-blue-600 transition-colors shadow-lg shadow-slate-800/20 flex items-center gap-2"
            >
              {showAllGallery ? 'Show Less' : 'See More Photos'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
