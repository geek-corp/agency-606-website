"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Prevent background scrolling when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isOpen]);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-surface/80 backdrop-blur-md px-6 py-6 flex justify-between items-center border-b border-surface-variant/50">
        <Link href="/">
          <motion.div 
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="cursor-pointer"
          >
            <img src="/logo606letterswhite.png" alt="606 Agency Logo" className="h-16 md:h-20 lg:h-24 w-auto object-contain drop-shadow-xl hover:scale-105 transition-transform duration-300" />
          </motion.div>
        </Link>
        <div className="flex flex-col items-end gap-12">
          <button onClick={() => setIsOpen(true)} className="text-primary hover:text-white transition-colors cursor-pointer group">
            <Menu className="w-10 h-10 group-hover:scale-110 transition-transform" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[100] bg-surface flex flex-col items-center justify-center overflow-hidden"
          >
            {/* Background Texture inside menu */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-screen" style={{ backgroundImage: "url('/rm380-19a.jpg')", backgroundSize: "cover" }} />

            <div className="absolute top-8 right-8 z-[110]">
              <button onClick={() => setIsOpen(false)} className="text-primary hover:text-white transition-colors cursor-pointer group p-4">
                <X className="w-12 h-12 md:w-16 md:h-16 group-hover:scale-110 group-hover:rotate-90 transition-all duration-500" />
              </button>
            </div>

            <nav className="flex flex-col items-center gap-10 md:gap-12 text-center relative z-10">
              {[
                { name: "HOME", path: "/" },
                { name: "SERVICES", path: "/services" },
                { name: "ABOUT", path: "/about" },
              ].map((link, i) => (
                <Link key={i} href={link.path} onClick={() => setIsOpen(false)}>
                  <motion.span 
                    initial={{ y: 80, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -50, opacity: 0 }}
                    transition={{ delay: i * 0.1, type: "spring", stiffness: 100, damping: 20 }}
                    className="block kinetic-text text-[15vw] md:text-9xl font-black italic uppercase text-white hover:text-primary transition-colors duration-300 cursor-pointer drop-shadow-2xl leading-[0.8]"
                  >
                    {link.name}
                  </motion.span>
                </Link>
              ))}
              
              <motion.a 
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -50, opacity: 0 }}
                transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
                href="mailto:606marketingagency@gmail.com"
                className="mt-16 text-white/50 hover:text-white border-b border-primary pb-2 font-bold tracking-[0.2em] transition-colors"
                onClick={() => setIsOpen(false)}
              >
                CONTACT AGENCY
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
