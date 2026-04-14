import { motion } from "motion/react";

const tools = [
  { name: "Midjourney", category: "Image Generation" },
  { name: "Runway Gen-2", category: "Video Generation" },
  { name: "Pika Labs", category: "Animation" },
  { name: "ElevenLabs", category: "Voice AI" },
  { name: "HeyGen", category: "Avatar AI" },
  { name: "Adobe Premiere", category: "Editing" },
  { name: "After Effects", category: "VFX" },
  { name: "Sora", category: "Next-Gen Video" },
];

export function Tools() {
  return (
    <section id="tools" className="py-24 bg-black border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-sans font-bold mb-4">AI TECH STACK</h2>
          <p className="text-zinc-500 max-w-xl mx-auto">Leveraging the most advanced artificial intelligence tools to deliver world-class video content.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {tools.map((tool, index) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="glass p-6 rounded-2xl border border-white/5 hover:border-white/20 transition-all text-center"
            >
              <h4 className="font-bold text-lg mb-1">{tool.name}</h4>
              <p className="text-xs text-zinc-500 uppercase tracking-widest">{tool.category}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
