"use client";

import { motion } from "framer-motion";
import { Menu, Activity, Search, LineChart } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "../../components/Navbar";

export default function ServicesPage() {
  return (
    <div className="relative w-full overflow-hidden font-body text-on-surface bg-surface min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-48 pb-24 px-6 md:px-12 border-b border-surface-variant/30 flex-grow">
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none mix-blend-screen">
          <Image src="/3d-graph-computer-illustration.jpg" alt="Tech Abstract Background" fill className="object-cover grayscale" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <h1 className="kinetic-text text-[15vw] sm:text-[10vw] leading-[0.85] tracking-tighter uppercase text-primary mb-16 break-words">
            ABSOLUTE<br/><span className="text-white">DOMINANCE</span>
          </h1>
          
          <div className="max-w-4xl border-l-[6px] border-primary pl-6 md:pl-10 py-4 mb-24">
            <motion.p 
              initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
              className="text-white/80 text-lg md:text-3xl font-bold tracking-wide leading-relaxed"
            >
              We engineer high-velocity growth through kinetic strategy and brutalist digital execution. Beyond the algorithm.
            </motion.p>
          </div>

          {/* Service Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: Activity, title: "Content Management", desc: "Management of multiple social media platforms, including content creation, scheduling, and community engagement." },
              { icon: Search, title: "Search Engine Optimization", desc: "Advanced on-page and off-page SEO optimization, keyword research, and backlink building strategies to improve visibility." },
              { icon: LineChart, title: "Market Analysis", desc: "In-depth market research and analysis, including customer profiling, competitor analysis, and industry insights." }
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-surface-container p-10 border border-surface-variant hover:border-primary transition-colors group cursor-default"
              >
                <service.icon className="w-12 h-12 text-primary mb-8 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-black italic uppercase text-white mb-4 kinetic-text">{service.title}</h3>
                <p className="text-white/60 font-medium leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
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
