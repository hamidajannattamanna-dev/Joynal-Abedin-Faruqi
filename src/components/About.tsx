import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

export function About() {
  const features = [
    {
      title: "AI Video Expertise",
      description: "Specialized in creating viral short-form and long-form content using cutting-edge AI tools"
    },
    {
      title: "Fast Turnaround",
      description: "Deliver 3-5 high-quality videos per day with systematic workflows and quality assurance"
    },
    {
      title: "Results-Focused",
      description: "Every video is optimized for engagement, retention, and conversion metrics"
    }
  ];

  return (
    <section id="about" className="py-24 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-sans font-bold text-white">About Me</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-blue-500/20 relative z-10 bg-zinc-900 shadow-[0_0_60px_-15px_rgba(59,130,246,0.5)]">
              <img 
                src="https://drive.google.com/thumbnail?id=15GTwNZYh_lafNZ6msz9i-aM8FUUA_Y7Z&sz=w1200" 
                alt="Joynal Abedin" 
                className="w-full h-full object-cover brightness-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
            </div>
            {/* Decorative blue glow behind the image */}
            <div className="absolute -inset-4 bg-blue-600/20 blur-3xl rounded-full -z-10 animate-pulse" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-3xl md:text-4xl font-sans font-bold mb-6 text-white">
              Hi, I'm Joynal Abedin
            </h3>
            <p className="text-base md:text-lg text-zinc-400 mb-10 leading-relaxed">
              I'm an AI video creator and content specialist with a passion for creating viral, 
              high-converting video content. With expertise in AI tools, video editing, and 
              content strategy, I help entrepreneurs and businesses scale their online 
              presence through quality video content.
            </p>
            
            <div className="space-y-8 mb-12">
              {features.map((feature, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="mt-1 w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">{feature.title}</h4>
                    <p className="text-zinc-500 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-l-4 border-blue-600 pl-6 py-2">
              <p className="text-zinc-300 text-lg italic font-medium leading-relaxed">
                "My mission is to help creators and businesses go viral by combining AI innovation with strategic content creation."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
