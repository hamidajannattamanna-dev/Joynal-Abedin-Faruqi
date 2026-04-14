import { motion } from "motion/react";
import { Video, Youtube, Zap, Monitor, Smartphone, MessageSquare } from "lucide-react";

const services = [
  {
    icon: Youtube,
    title: "YouTube Content",
    description: "Full-length high-retention videos optimized for the YouTube algorithm.",
    color: "bg-red-500/10 text-red-500"
  },
  {
    icon: Smartphone,
    title: "Shorts & TikTok",
    description: "Viral-ready vertical content designed to capture attention in seconds.",
    color: "bg-brand-primary/10 text-brand-primary"
  },
  {
    icon: Monitor,
    title: "Explainer Videos",
    description: "Complex ideas simplified through stunning AI-powered visuals.",
    color: "bg-brand-accent/10 text-brand-accent"
  },
  {
    icon: Zap,
    title: "AI Automation",
    description: "Streamlined video production workflows for consistent content output.",
    color: "bg-yellow-500/10 text-yellow-500"
  },
  {
    icon: Video,
    title: "Cinematic Ads",
    description: "High-end commercial spots that look like Hollywood productions.",
    color: "bg-brand-secondary/10 text-brand-secondary"
  },
  {
    icon: MessageSquare,
    title: "Consultation",
    description: "Strategy sessions to help you leverage AI in your media business.",
    color: "bg-zinc-500/10 text-zinc-400"
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-sans font-bold mb-4">SERVICES</h2>
          <p className="text-zinc-500 max-w-xl mx-auto">High-converting AI video content tailored to your brand's unique voice and goals.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass p-8 rounded-2xl border border-white/5 hover:border-white/20 transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-white group-hover:text-black transition-colors">
                <service.icon className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-sans font-bold mb-4">{service.title}</h3>
              <p className="text-sm text-zinc-500 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
