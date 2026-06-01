import { motion } from 'motion/react';
import { Headset, ShoppingBag, Zap, Truck } from 'lucide-react';

const verticals = [
  {
    icon: Headset,
    title: "B2B Networks",
    category: "B2B & Telecommunication Solutions",
    description: "Empowering workforces with next-gen calling and earning platforms. We connect verified telecallers with secure databases, creating remote earning opportunities under professional customer care frameworks.",
  },
  {
    icon: ShoppingBag,
    title: "Multi-Vendor E-Commerce",
    category: "Next-Gen E-Commerce & Fashion",
    description: "Revolutionizing the digital marketplace with scalable retail platforms. From high-end apparel to everyday tech accessories, we host seamless buying and selling experiences.",
  },
  {
    icon: Zap,
    title: "Smart Tech Utilities",
    category: "Digital Utility & Automation Tools",
    description: "Building highly efficient, automated web applications and utility downloaders that simplify daily digital tasks for millions of global users.",
  },
  {
    icon: Truck,
    title: "Logistics Solutions",
    category: "Logistics & Smart Delivery Frameworks",
    description: "Optimizing modern supply chains and delivery logistics to ensure speed, efficiency, and reliability in every network we operate.",
  }
];

export default function Verticals() {
  return (
    <section className="py-24 sm:py-32 px-6 sm:px-12 lg:px-24 bg-white relative">
      <div className="max-w-7xl mx-auto">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-sm font-semibold tracking-widest text-emerald-600 uppercase mb-3">Our Verticals</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">What We Do</h3>
          <p className="text-xl text-slate-500 max-w-3xl mx-auto font-light">
            An interconnected portfolio of businesses designed to engineer efficiency and generate large-scale value.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {verticals.map((vertical, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-8 sm:p-10 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-emerald-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="h-16 w-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-emerald-500 text-white flex items-center justify-center mb-8 shadow-md transform group-hover:rotate-6 transition-transform duration-300">
                  <vertical.icon size={32} strokeWidth={1.5} />
                </div>
                
                <h4 className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-2">
                  {vertical.category}
                </h4>
                <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-700 transition-colors">
                  {vertical.title}
                </h3>
                
                <p className="text-slate-600 leading-relaxed font-light">
                  {vertical.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
