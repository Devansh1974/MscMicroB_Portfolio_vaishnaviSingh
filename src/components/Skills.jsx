import React from 'react';
import { motion } from 'framer-motion';
import { TestTubeDiagonal, Microscope, Dna, Activity, Search, ShieldPlus, Check, ThermometerSun, Wind } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Molecular Biology",
      icon: <Dna size={24} className="text-blue-500" />,
      skills: [
        "PCR for TB, HBV",
        "DNA extraction from clinical sample (sputum, blood)",
        "Southern Blotting",
        "Plasmid isolation",
        "Agarose gel electrophoresis"
      ]
    },
    {
      title: "Microbiology & Culture",
      icon: <Microscope size={24} className="text-teal-500" />,
      skills: [
        "Clinical Culture & Subculture",
        "Selective/Differential media (MacConkey, Blood agar, SDA, MSA)",
        "Bacterial culture & media preparation",
        "ZN & AFB Staining for TB, Gram staining",
        "Fungal detection and identification"
      ]
    },
    {
      title: "Biochemical & Testing",
      icon: <TestTubeDiagonal size={24} className="text-indigo-500" />,
      skills: [
        "ELISA for Dengue, Chikungunya",
        "Biochemical Tests (Catalase, Oxidase, Indole, Coagulase)",
        "HIV test and Iodine test",
        "SDS-PAGE protein analysis",
        "Light Microscopy"
      ]
    },
    {
      title: "Lab Equipment & Safety",
      icon: <ThermometerSun size={24} className="text-orange-500" />,
      skills: [
        "Incubators and hot air oven",
        "Autoclave operation",
        "Standard operating procedures (SOP)",
        "BSL-1 & BSL-2 Lab protocols"
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4"
          >
            Technical Core Skills
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1.5 bg-blue-600 mx-auto rounded-full"
          ></motion.div>
          <p className="mt-6 text-xl text-slate-600 max-w-2xl mx-auto">
            Hands-on experience with modern laboratory equipment and microbiological techniques.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ type: "spring", stiffness: 80, damping: 15, delay: index * 0.15 }}
              className="bg-slate-50 rounded-3xl p-8 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-slate-100"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-white rounded-2xl shadow-sm">
                  {category.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-800">{category.title}</h3>
              </div>
              
              <div className="grid grid-cols-1 gap-4">
                {category.skills.map((skill, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white px-4 py-3 rounded-xl border border-slate-100">
                    <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                      <Check size={14} className="text-blue-600" />
                    </div>
                    <span className="text-slate-700 font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
