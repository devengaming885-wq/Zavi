import { motion } from 'motion/react';
import { ShieldCheck, TrendingUp, Handshake } from 'lucide-react';

const values = [
  {
    icon: ShieldCheck,
    title: "Security First",
    description: "Advanced KYC & verification processes ensuring a safe ecosystem.",
  },
  {
    icon: TrendingUp,
    title: "Hyper Growth",
    description: "Constant scaling and digital innovation driving our businesses forward.",
  },
  {
    icon: Handshake,
    title: "Absolute Trust",
    description: "Transparent systems and networks for all our users and partners.",
  }
];

export default function Values() {
  return (
    <section className="py-24 px-6 sm:px-12 lg:px-24 bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <h2 className="text-sm font-semibold tracking-widest text-emerald-400 uppercase mb-3">Our Core Values</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">Built on Principles that Matter</h3>
            <p className="text-slate-400 font-light text-lg leading-relaxed">
              We engineer our systems and relationships with the highest standards of integrity, enabling robust scalability across all our ventures.
            </p>
          </motion.div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="flex flex-col border border-slate-800 bg-slate-800/50 rounded-2xl p-8 hover:bg-slate-800 transition-colors"
              >
                <div className="h-12 w-12 rounded-xl bg-gradient-to-tr from-blue-500 to-emerald-400 text-white flex items-center justify-center mb-6">
                  <value.icon size={24} strokeWidth={2} />
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{value.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
