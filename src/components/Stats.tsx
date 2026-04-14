import { motion } from "motion/react";

export function Stats() {
  const stats = [
    { label: "Revenue Growth", value: "250%" },
    { label: "Saved on Ads", value: "200%" },
  ];

  const avatars = [
    "https://picsum.photos/seed/avatar1/100/100",
    "https://picsum.photos/seed/avatar2/100/100",
    "https://picsum.photos/seed/avatar3/100/100",
    "https://picsum.photos/seed/avatar4/100/100",
  ];

  return (
    <section className="py-24 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Stats Grid */}
        <div className="flex flex-wrap justify-center gap-16 md:gap-32 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-6xl md:text-8xl font-sans font-bold text-blue-500 mb-4">
                {stat.value}
              </div>
              <div className="text-xl md:text-2xl text-zinc-300 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Social Proof */}
        <div className="text-center mb-12">
          <p className="text-zinc-400 text-lg mb-8">Loved by 500+ Businesses worldwide</p>
          <div className="flex justify-center -space-x-4 mb-12">
            {avatars.map((avatar, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="w-16 h-16 rounded-full border-4 border-black overflow-hidden bg-gradient-to-br from-blue-400 to-purple-500"
              >
                <img 
                  src={avatar} 
                  alt={`Client ${i + 1}`} 
                  className="w-full h-full object-cover opacity-80 mix-blend-overlay"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ))}
          </div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block"
          >
            <a 
              href="#contact"
              className="inline-flex items-center justify-center px-10 py-5 bg-blue-600 text-white text-xl font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-[0_0_30px_-5px_rgba(37,99,235,0.6)] hover:shadow-[0_0_40px_-5px_rgba(37,99,235,0.8)] active:scale-95"
            >
              Book A Call
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
