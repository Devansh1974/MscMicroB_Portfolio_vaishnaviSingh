import React from 'react';
import { motion } from 'framer-motion';
import { Medal, ExternalLink } from 'lucide-react';

const Certifications = () => {
  const certifications = [
    {
      title: "NPTEL- Genetic Engineering: Theory and Application",
      date: "July-October 2025"
    },
    {
      title: "FSSAI Regulation for Food Labelling and Display",
      date: "Virtual training program (03Hrs 40 Min)"
    },
    {
      title: "Food Packaging and Techniques",
      date: ""
    },
    {
      title: "LEAF- Life Science Education & Career Fair",
      date: "Organised by Biotecnika Info Labs Pvt. Ltd on 14th and 15th June 2025"
    }
  ];

  return (
    <section id="certifications" className="py-24 bg-slate-50 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4"
          >
            Certifications & Training
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1.5 bg-blue-600 mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:border-blue-200 transition-all flex items-start gap-4 group"
            >
              <div className="p-3 bg-teal-50 text-teal-600 rounded-xl group-hover:bg-teal-500 group-hover:text-white transition-colors">
                <Medal size={24} />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-slate-800 leading-tight mb-2 group-hover:text-blue-600 transition-colors">
                  {cert.title}
                </h3>
                {cert.date && (
                  <p className="text-slate-500 font-medium text-sm">
                    {cert.date}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
