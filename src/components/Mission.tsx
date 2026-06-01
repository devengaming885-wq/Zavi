import { motion } from 'motion/react';

export default function Mission() {
  return (
    <section className="bg-slate-50 py-24 sm:py-32 px-6 sm:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 sticky top-24"
          >
            <h2 className="text-sm font-semibold tracking-widest text-blue-600 uppercase mb-3">Our Mission</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Who We Are</h3>
            <div className="h-1.5 w-16 bg-gradient-to-r from-blue-600 to-emerald-500 rounded-full"></div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-8"
          >
            <p className="text-2xl md:text-3xl lg:text-4xl text-slate-800 font-light leading-snug sm:leading-snug lg:leading-snug">
              Founded on the principles of trust, innovation, and scalability, <span className="font-semibold text-slate-900">Zavi Global</span> is a multi-diversified corporate hub. 
            </p>
            <p className="text-2xl md:text-3xl lg:text-4xl text-slate-500 font-light leading-snug sm:leading-snug lg:leading-snug mt-6">
              We don't just solve one problem—we build an interconnected ecosystem where technology, commerce, and communication meet to drive real growth.
            </p>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
