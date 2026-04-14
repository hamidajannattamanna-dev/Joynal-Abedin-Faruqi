import { Video, Twitter, Instagram, Youtube, Linkedin, Github } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-20 bg-black border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
          <div className="max-w-sm">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <Video className="w-5 h-5 text-black" />
              </div>
              <span className="font-sans font-bold text-xl tracking-tighter">FARUQI</span>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed mb-8">
              Pioneering the future of digital media through advanced AI video generation and cinematic storytelling.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-16">
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 mb-6">Navigation</h4>
              <ul className="space-y-4 text-sm text-zinc-500">
                <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#work" className="hover:text-white transition-colors">Work</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 mb-6">Social</h4>
              <ul className="space-y-4 text-sm text-zinc-500">
                <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-white/5 text-[10px] text-zinc-600 font-bold uppercase tracking-[0.1em]">
          <p>© 2026 Joynal Abedin Faruqi</p>
          <p>Built with AI for the Future</p>
        </div>
      </div>
    </footer>
  );
}
