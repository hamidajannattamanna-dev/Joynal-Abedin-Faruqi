import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Alex Thompson",
    role: "CEO, TechScale",
    content: "Joynal's AI video systems transformed our organic reach. We saw a 300% increase in leads within the first month.",
    rating: 5
  },
  {
    name: "Sarah Jenkins",
    role: "Marketing Director",
    content: "The quality of the AI explainer videos is indistinguishable from high-end studio productions. Truly impressive work.",
    rating: 5
  },
  {
    name: "Michael Chen",
    role: "Content Creator",
    content: "Finally, a system that actually generates leads on autopilot. The Done-For-You approach saved me 20+ hours a week.",
    rating: 5
  }
];

export function Review() {
  return (
    <section id="review" className="py-24 bg-black border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-sans font-bold mb-4">CLIENT REVIEWS</h2>
          <p className="text-zinc-500 max-w-xl mx-auto">Don't just take our word for it. Here is what industry leaders have to say about our AI video systems.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass p-8 rounded-3xl border border-white/5 flex flex-col"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-blue-500 text-blue-500" />
                ))}
              </div>
              <Quote className="w-8 h-8 text-zinc-800 mb-4" />
              <p className="text-zinc-400 mb-8 flex-1 italic">"{review.content}"</p>
              <div>
                <h4 className="font-bold text-white">{review.name}</h4>
                <p className="text-xs text-zinc-500 uppercase tracking-widest">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
