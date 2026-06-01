import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-24 pb-16 sm:pt-32 sm:pb-24 lg:pb-32 px-6 sm:px-12 lg:px-24">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 left-1/2 -ml-64 w-[40rem] h-[40rem] opacity-20 blur-3xl rounded-full bg-gradient-to-tr from-blue-400 to-emerald-300 pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[30rem] h-[30rem] opacity-10 blur-3xl rounded-full bg-emerald-400 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.6 }}
           className="inline-flex items-center px-4 py-2 rounded-full bg-slate-50 border border-slate-100 text-sm font-medium text-slate-600 mb-8 shadow-sm"
        >
          <span className="flex h-2 w-2 rounded-full bg-emerald-500 mr-2"></span>
          Welcome to ZG Ventures
        </motion.div>

        <motion.h1
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6, delay: 0.1 }}
           className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-slate-900 mb-8"
        >
          Shaping the Future of <br className="hidden md:block"/>
          <span className="bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">
            Business Ecosystems.
          </span>
        </motion.h1>

        <motion.p
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6, delay: 0.2 }}
           className="text-lg sm:text-xl md:text-2xl text-slate-600 font-light max-w-3xl leading-relaxed"
        >
          At Zavi Global, we build intelligent technology, seamless networks, and digital tools that empower businesses and individuals worldwide.
        </motion.p>
      </div>
    </section>
  );
}
