import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award } from 'lucide-react';

const EducationCard = ({ degree, institution, year, score, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 50, scale: 0.95 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ type: "spring", stiffness: 100, damping: 20, delay }}
    className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 hover:border-blue-200 transition-all duration-300 group"
  >
    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
      <div className="flex items-start gap-4">
        <div className="p-3 bg-blue-50 rounded-xl text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
          <GraduationCap size={28} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">{degree}</h3>
          <p className="text-lg text-slate-600 font-medium">{institution}</p>
          {score && (
            <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-sm font-semibold">
              <Award size={16} />
              Score: {score}
            </div>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2 text-slate-500 font-medium bg-slate-50 px-4 py-2 rounded-lg whitespace-nowrap self-start">
        <Calendar size={18} />
        {year}
      </div>
    </div>
  </motion.div>
);

const About = () => {
  const education = [
    {
      degree: "Master of Science in Microbiology",
      institution: "Galgotias University, Greater Noida",
      year: "2024 - 2026",
      score: null,
    },
    {
      degree: "Bachelor of Science in Botany, Zoology",
      institution: "Dr. Rammanohar Lohia Avadh University, Ayodhya",
      year: "2020 - 2023",
      score: "75.5%",
    },
    {
      degree: "Senior Secondary School",
      institution: "Saraswati Vidya Mandir, Sultanpur, UP",
      year: "2019 - 2020",
      score: "80%",
    }
  ];

  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4"
          >
            Educational Background
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1.5 bg-blue-600 mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="space-y-6">
          {education.map((edu, index) => (
            <EducationCard 
              key={index}
              degree={edu.degree}
              institution={edu.institution}
              year={edu.year}
              score={edu.score}
              delay={index * 0.15}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
