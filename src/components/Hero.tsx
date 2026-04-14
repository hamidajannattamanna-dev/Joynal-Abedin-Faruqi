import { motion } from "motion/react";
import { Play, Sparkles, ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden bg-black">
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl font-sans font-bold leading-[1.1] tracking-tight mb-2 text-white"
        >
          AI Video Creator
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-4xl sm:text-5xl md:text-6xl font-sans font-bold leading-[1.1] tracking-tight mb-8 text-blue-500"
        >
          Get More Leads
        </motion.h2>

        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-2xl font-sans font-medium text-white/90 mb-6"
        >
          Quality Content. Real Results.
        </motion.h3>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="max-w-3xl mx-auto text-sm md:text-base text-zinc-400 mb-16 leading-relaxed"
        >
          We help entrepreneurs and businesses with Done-For-You organic content systems 
          that generate leads on autopilot.
        </motion.p>

        {/* Testimonial Box */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="max-w-2xl mx-auto p-8 rounded-2xl border border-blue-900/30 bg-[#020617]/80 backdrop-blur-sm relative"
        >
          <p className="text-white text-lg md:text-xl font-medium italic mb-6">
            "Honestly, they are the best in the game, and I highly recommend"
          </p>
          <div className="flex flex-col items-center">
            <span className="text-blue-500 font-bold text-sm mb-1">Nick Barner</span>
            <span className="text-zinc-500 text-xs uppercase tracking-widest">Content Creator</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
