import { motion } from "motion/react";
import { Calendar, Clock, Video, ArrowRight } from "lucide-react";

export function Booking() {
  return (
    <section id="booking" className="py-24 bg-black border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto glass p-8 md:p-16 rounded-[40px] border border-white/5 relative overflow-hidden">
          {/* Background Glow */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl" />
          
          <div className="relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl font-sans font-bold mb-6 text-white">READY TO SCALE?</h2>
            <p className="text-zinc-400 text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
              Book a free 15-minute discovery call to discuss your content strategy and see how our AI video systems can generate leads for your business.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="flex flex-col items-center p-6 rounded-2xl bg-white/5 border border-white/5">
                <Clock className="w-6 h-6 text-blue-500 mb-4" />
                <span className="text-sm font-bold text-white uppercase tracking-widest">15 Minutes</span>
              </div>
              <div className="flex flex-col items-center p-6 rounded-2xl bg-white/5 border border-white/5">
                <Video className="w-6 h-6 text-blue-500 mb-4" />
                <span className="text-sm font-bold text-white uppercase tracking-widest">Zoom Call</span>
              </div>
              <div className="flex flex-col items-center p-6 rounded-2xl bg-white/5 border border-white/5">
                <Calendar className="w-6 h-6 text-blue-500 mb-4" />
                <span className="text-sm font-bold text-white uppercase tracking-widest">Free Audit</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto bg-blue-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2 group">
                Schedule My Call
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <p className="text-xs text-zinc-500 font-medium italic">
                *Limited spots available for this month
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
