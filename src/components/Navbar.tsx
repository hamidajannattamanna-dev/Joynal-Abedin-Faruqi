import { motion } from "motion/react";
import { Menu, X, Play, Video, Sparkles, MessageSquare } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Review", href: "#review" },
    { name: "Work", href: "#work" },
    { name: "Case Study", href: "#case-study" },
    { name: "Process", href: "#process" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4">
      <motion.div 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass flex items-center justify-between w-full max-w-7xl px-8 py-3 rounded-2xl"
      >
        {/* Logo Section */}
        <div className="flex items-center gap-1 flex-shrink-0">
          <span className="font-sans font-bold text-xl tracking-tight text-blue-500">JOYNAL</span>
          <span className="font-sans font-bold text-xl tracking-tight text-white">ABEDIN</span>
        </div>

        {/* Desktop Links Section - Centered */}
        <div className="hidden md:flex items-center justify-center gap-8 flex-1 px-4">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium text-white/80 hover:text-blue-500 transition-colors whitespace-nowrap"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* CTA Button Section */}
        <div className="hidden md:flex items-center justify-end flex-shrink-0">
          <a 
            href="#booking"
            className="bg-blue-600 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-blue-700 transition-all whitespace-nowrap"
          >
            Book A Call
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </motion.div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center gap-8 md:hidden"
        >
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-3xl font-sans font-bold text-white hover:text-blue-500 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#booking"
            onClick={() => setIsOpen(false)}
            className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-bold"
          >
            Book A Call
          </a>
        </motion.div>
      )}
    </nav>
  );
}
