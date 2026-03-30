"use client";

import { motion } from "framer-motion";
import { Menu, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "../../components/Navbar";

export default function AboutPage() {
  return (
    <div className="relative w-full overflow-hidden font-body text-on-surface bg-surface min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-48 pb-24 px-6 md:px-12 border-b border-surface-variant/30 flex-grow">
        {/* Abstract Image Layer Revealed */}
        <div className="absolute inset-0 z-0 opacity-[0.15] pointer-events-none mix-blend-luminosity">
          <div className="absolute inset-0 bg-surface/80 z-10 backdrop-blur-sm" />
          <Image src="/rm380-19a.jpg" alt="Tech Abstract Packages Background" fill className="object-cover grayscale contrast-200" />
        </div>

        <div className="relative z-10">
          <h1 className="kinetic-text text-[15vw] leading-[0.8] tracking-tighter uppercase text-primary mb-16">
            WHO<br/><span className="text-white">WE ARE</span>
          </h1>
          
          <div className="max-w-5xl border-l-[6px] border-primary pl-6 md:pl-10 py-4 mb-24">
            <motion.p 
              initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
              className="text-white text-xl md:text-4xl font-black tracking-wide leading-relaxed mb-8"
            >
              At 606 Marketing Agency, we specialize in propelling brands to new heights through innovative and tailored marketing strategies.
            </motion.p>
            <motion.p 
              initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
              className="text-white/60 text-lg md:text-2xl font-bold leading-relaxed"
            >
              Our mission is to empower entrepreneurs with the tools and expertise needed to navigate the competitive landscape and achieve sustainable growth. Every business is unique, which is why we take a deeply personalized approach—collaborating closely to gain an intense understanding of your goals, target audience, and industry dynamics to drive absolute results.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Extreme Metric Section */}
      <section className="py-24 px-6 md:px-12 bg-primary text-surface relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-16">
           <h2 className="text-4xl md:text-6xl font-black italic uppercase leading-none kinetic-text w-full lg:w-1/2">
             NETWORKING WITH CHIEF MARKETING OFFICER OF THE NFL
           </h2>
           <div className="w-full lg:w-1/2 text-left lg:text-right font-bold tracking-widest uppercase text-sm md:text-base border-t-4 border-surface pt-6">
             B.S.B.A Marketing & Economics
           </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-surface-container py-20 px-6 md:px-12 border-t border-surface-variant/30 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-16">
          <div className="flex flex-col gap-6 w-full lg:w-1/3">
            <Link href="/">
              <img src="/logo606letterswhite.png" alt="606 Agency Logo" className="h-24 md:h-32 lg:h-40 w-auto object-contain self-start drop-shadow-2xl cursor-pointer hover:scale-105 transition-transform" />
            </Link>
            <p className="text-white/70 font-bold uppercase tracking-widest text-xs md:text-sm leading-relaxed max-w-xs mt-4">
              Performance-driven strategy for the next generation of market leaders.
            </p>
          </div>

          <div className="w-full md:w-2/3 grid grid-cols-2 md:grid-cols-3 gap-12 font-bold uppercase tracking-[0.2em] text-xs md:text-sm">
             <div className="flex flex-col gap-6 text-white/60">
                <span className="text-primary pb-4 border-b border-primary w-min">COMPANY</span>
                <Link href="/about" className="hover:text-white transition-colors w-min">About</Link>
                <Link href="/services" className="hover:text-white transition-colors w-min">Services</Link>
                <Link href="/" className="hover:text-white transition-colors w-min">Contact</Link>
             </div>
             <div className="flex flex-col gap-6 text-white/60">
                <span className="text-primary pb-4 border-b border-primary block w-max">LOCATE</span>
                <span className="leading-relaxed hover:text-white transition-colors duration-300">
                  606 West Broadway<br />
                  Suite 404<br />
                  New York, NY 10012
                </span>
             </div>
             <div className="flex flex-col gap-6 text-white/60">
                <span className="text-primary pb-4 border-b border-primary block w-max">CONTACT</span>
                <span className="leading-relaxed hover:text-white transition-colors duration-300 lowercase">
                  606marketingagency@gmail.com<br/>
                  (606) 620-2290
                </span>
             </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-surface-variant/30 flex justify-between items-center text-xs font-bold uppercase tracking-[0.2em] text-white/50">
          <p>© 2026 606 AGENCY.</p>
        </div>
      </footer>
    </div>
  );
}
