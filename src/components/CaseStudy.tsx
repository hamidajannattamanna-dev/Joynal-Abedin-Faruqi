import { motion } from "motion/react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const cases = [
  {
    title: "SaaS Growth Strategy",
    client: "CloudFlow AI",
    result: "+450% Conversion Rate",
    description: "We implemented a series of AI-generated product explainers that simplified complex features for potential customers.",
    tags: ["Product Demo", "Lead Gen", "AI Voiceover"]
  },
  {
    title: "Viral YouTube Series",
    client: "TechPulse",
    result: "1.2M Views in 30 Days",
    description: "A data-driven AI video series designed for high retention and shareability across social platforms.",
    tags: ["Short Form", "Retention Hack", "Viral Design"]
  }
];

export function CaseStudy() {
  return (
    <section id="case-study" className="py-24 bg-black border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-sans font-bold mb-4">CASE STUDIES</h2>
            <p className="text-zinc-500 max-w-md">Real results for real businesses. See how we use AI to drive measurable growth.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {cases.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass p-8 md:p-12 rounded-[40px] border border-white/5 group hover:border-blue-500/30 transition-all"
            >
              <div className="flex justify-between items-start mb-8">
                <div>
                  <span className="text-blue-500 font-bold text-sm uppercase tracking-widest mb-2 block">{item.client}</span>
                  <h3 className="text-2xl md:text-4xl font-bold text-white">{item.title}</h3>
                </div>
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <ArrowUpRight className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-blue-600/10 border border-blue-500/20 rounded-2xl p-6 mb-8">
                <div className="flex items-center gap-3 text-blue-500 font-bold text-xl">
                  <CheckCircle2 className="w-6 h-6" />
                  {item.result}
                </div>
              </div>

              <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
                {item.description}
              </p>

              <div className="flex flex-wrap gap-3">
                {item.tags.map(tag => (
                  <span key={tag} className="px-4 py-1.5 rounded-full bg-white/5 text-zinc-500 text-xs font-bold uppercase tracking-widest">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
