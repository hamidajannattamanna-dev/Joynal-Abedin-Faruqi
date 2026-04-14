import { motion } from "motion/react";
import { Play, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Viral YouTube Series",
    category: "YouTube Content",
    image: "https://picsum.photos/seed/yt1/800/600",
    stats: "2.4M Views"
  },
  {
    title: "TikTok Growth Strategy",
    category: "Shorts & TikTok",
    image: "https://picsum.photos/seed/tiktok1/800/600",
    stats: "5.1M Views"
  },
  {
    title: "SaaS Product Explainer",
    category: "Explainer Videos",
    image: "https://picsum.photos/seed/explainer1/800/600",
    stats: "150K Views"
  },
  {
    title: "Cinematic Brand Story",
    category: "YouTube Content",
    image: "https://picsum.photos/seed/brand1/800/600",
    stats: "800K Views"
  },
  {
    title: "Daily Motivation Shorts",
    category: "Shorts & TikTok",
    image: "https://picsum.photos/seed/shorts1/800/600",
    stats: "1.2M Views"
  },
  {
    title: "AI Tech Breakdown",
    category: "Explainer Videos",
    image: "https://picsum.photos/seed/tech1/800/600",
    stats: "400K Views"
  }
];

export function Portfolio() {
  return (
    <section id="work" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-sans font-bold mb-4">SELECTED WORKS</h2>
            <p className="text-zinc-500 max-w-md">A collection of high-impact AI-generated videos that pushed the boundaries of digital storytelling.</p>
          </div>
          <button className="text-xs font-bold uppercase tracking-[0.2em] border-b border-white/20 pb-1 hover:border-white transition-colors">
            View All
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative aspect-video rounded-2xl overflow-hidden bg-zinc-900 border border-white/5"
            >
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 mb-1">{project.category}</span>
                <h3 className="text-xl font-sans font-bold text-white">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
