import { motion } from "motion/react";
import { ArrowUpRight, Calendar, User } from "lucide-react";

const articles = [
  {
    title: "The Future of AI in Filmmaking: 2026 Trends",
    excerpt: "How generative AI is changing the landscape of professional video production.",
    date: "March 15, 2026",
    author: "Joynal Faruqi",
    image: "https://picsum.photos/seed/blog1/600/400"
  },
  {
    title: "Mastering AI Prompting for Cinematic Visuals",
    excerpt: "A deep dive into the techniques used to create stunning AI-generated scenes.",
    date: "March 10, 2026",
    author: "Joynal Faruqi",
    image: "https://picsum.photos/seed/blog2/600/400"
  },
  {
    title: "Scaling Your Content with AI Video Tools",
    excerpt: "Practical tips for creators looking to increase their output without sacrificing quality.",
    date: "March 05, 2026",
    author: "Joynal Faruqi",
    image: "https://picsum.photos/seed/blog3/600/400"
  }
];

export function Insights() {
  return (
    <section id="insights" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-sans font-bold mb-4">INSIGHTS</h2>
            <p className="text-zinc-500 max-w-md">Stay ahead of the curve with our latest thoughts on AI media and technology.</p>
          </div>
          <button className="text-xs font-bold uppercase tracking-[0.2em] border-b border-white/20 pb-1 hover:border-white transition-colors">
            Read All
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <motion.article
              key={article.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="aspect-video rounded-2xl overflow-hidden mb-6 relative border border-white/5">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover opacity-80 transition-all duration-500 group-hover:opacity-100 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 mb-4">
                <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {article.date}</span>
              </div>
              <h3 className="text-xl font-sans font-bold mb-4 group-hover:text-zinc-300 transition-colors leading-tight">
                {article.title}
              </h3>
              <p className="text-sm text-zinc-500 line-clamp-2 leading-relaxed">
                {article.excerpt}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
