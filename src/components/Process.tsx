import { motion } from "motion/react";

const steps = [
  {
    number: "01",
    title: "Strategy & Audit",
    description: "We analyze your current content and identify high-leverage opportunities for AI integration."
  },
  {
    number: "02",
    title: "AI Scripting",
    description: "Our proprietary AI models generate high-retention scripts tailored to your brand's unique voice."
  },
  {
    number: "03",
    title: "Generation",
    description: "We use cutting-edge AI video and voice models to produce cinematic quality content at scale."
  },
  {
    number: "04",
    title: "Optimization",
    description: "Every video is manually refined and optimized for maximum engagement on your target platforms."
  }
];

export function Process() {
  return (
    <section id="process" className="py-24 bg-black border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-sans font-bold mb-4">OUR PROCESS</h2>
          <p className="text-zinc-500 max-w-xl mx-auto">A streamlined, data-driven workflow designed to deliver high-converting content with zero friction.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative group"
            >
              <div className="text-6xl font-bold text-white/5 mb-6 group-hover:text-blue-600/20 transition-colors">
                {step.number}
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{step.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">
                {step.description}
              </p>
              <div className="absolute top-0 left-0 w-12 h-1 bg-blue-600 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
