"use client";

import { motion, useScroll, useTransform, animate, useInView } from "framer-motion";
import { ArrowRight, Menu, CheckCircle2, Award, ShieldCheck, Star, Rocket } from "lucide-react";
import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "./Navbar";

export default function HomeClient() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Parallax effects
  const heroY = useTransform(scrollYProgress, [0, 0.2], ["0%", "25%"]);
  const opacityFade = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div ref={containerRef} className="relative w-full overflow-hidden font-body text-on-surface bg-surface">
      
      <Navbar />

      {/* SECTION 1: TYPOGRAPHIC BRUTALISM HERO */}
      {/* Fixed Viewport Constraints: Reduced padding and tightened margins so CTA is always visible */}
      <section className="relative min-h-[100svh] w-full flex flex-col justify-center p-6 pt-24 pb-8 md:pb-12 border-b border-surface-variant/30 overflow-hidden">
        
        {/* Extreme Parallax Image Layer */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-surface/50 z-10" />
          <Image 
            src="/view-futuristic-space-rocket.jpg" 
            alt="Futuristic Space Rocket"
            fill
            className="w-full h-full object-cover opacity-60 mix-blend-luminosity grayscale contrast-125"
          />
        </div>

        <motion.div 
          style={{ y: heroY, opacity: opacityFade }}
          className="relative z-10 w-full flex flex-col items-start mix-blend-difference mt-auto"
        >
          {/* Typographic Core: Font clamp so it never pushes the layout down aggressively */}
          <h1 className="kinetic-text text-[20vw] md:text-[13vw] lg:text-[11vw] leading-[0.8] tracking-tighter uppercase text-primary text-left w-full break-words">
            GROW
            <br />
            <span className="text-white">YOUR</span>
            <br />
            BUSINESS
          </h1>

          {/* Subheading & CTA tightly packed BELOW the giant text */}
          <div className="w-full flex flex-col lg:flex-row justify-between items-start lg:items-end mt-8 lg:mt-12 gap-8 lg:gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="max-w-2xl border-l-[6px] border-primary pl-6 md:pl-8 py-2"
            >
              <p className="text-white text-base md:text-xl font-bold tracking-wide leading-relaxed">
                We engineer high-velocity growth through kinetic strategy and brutalist digital execution. <span className="text-primary italic">Beyond the algorithm.</span>
              </p>
            </motion.div>

            <motion.button 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.2 }}
              whileHover={{ scale: 1.05, backgroundColor: "#ffffff" }}
              whileTap={{ scale: 0.95 }}
              className="w-full lg:w-auto bg-primary text-surface py-5 md:py-6 px-10 md:px-12 font-black text-base md:text-xl flex justify-between items-center gap-8 group hover:text-surface-lowest shrink-0 transition-colors"
            >
              <span>START YOUR EVOLUTION</span>
              <ArrowRight className="group-hover:translate-x-3 transition-transform w-6 h-6" />
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* MARQUEE SECTION - NEW MIND-BLOWING CONTENT */}
      <section className="w-full overflow-hidden bg-primary text-surface py-6 md:py-8 border-b border-surface-variant flex whitespace-nowrap">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 25, repeat: Infinity }}
          className="flex font-headline font-black italic text-3xl md:text-5xl uppercase tracking-tighter"
        >
          <MarqueeItem />
          <MarqueeItem />
          <MarqueeItem />
          <MarqueeItem />
        </motion.div>
      </section>

      {/* SECTION 1B: ELITE CLIENT PARTNERS */}
      <section className="py-24 px-6 md:px-12 w-full bg-surface-container relative border-b border-surface-variant/50">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/3"
          >
            <h2 className="kinetic-text text-4xl md:text-5xl text-white mb-6 leading-none">THE LEAGUE OF <span className="text-primary italic">TITANS</span></h2>
            <p className="text-white/60 text-sm md:text-base font-bold uppercase tracking-widest leading-relaxed">
              We exclusively engineer growth for global enterprises that demand absolute market dominance.
            </p>
          </motion.div>

          <div className="w-full lg:w-2/3 flex flex-wrap justify-center lg:justify-end items-center gap-12 md:gap-24">
             <motion.img 
               initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
               src="/pyg.png" alt="Procter & Gamble" 
               className="h-24 md:h-32 lg:h-40 w-auto object-contain grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-pointer hover:scale-110 drop-shadow-2xl" 
             />
             <motion.img 
               initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
               src="/hearsay.png" alt="Hearsay" 
               className="h-20 md:h-28 lg:h-32 w-auto object-contain brightness-0 invert opacity-50 hover:opacity-100 transition-all duration-500 cursor-pointer hover:scale-110 drop-shadow-2xl" 
             />
             <motion.img 
               initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5 }}
               src="/moen.png" alt="Moen" 
               className="h-16 md:h-24 lg:h-28 w-auto object-contain grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-pointer hover:scale-110 drop-shadow-2xl" 
             />
             <motion.img 
               initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.7 }}
               src="/ADHS.png" alt="ADHS" 
               className="h-14 md:h-20 lg:h-24 w-auto object-contain brightness-0 invert opacity-50 hover:opacity-100 transition-all duration-500 cursor-pointer hover:scale-110 drop-shadow-2xl" 
             />
          </div>
        </div>
      </section>

      {/* SECTION 2: CREDENTIALS - EXTREME ASYMMETRY */}
      <section className="relative py-24 md:py-32 px-6 md:px-12 w-full border-b border-surface-variant/50 flex flex-col md:flex-row justify-between items-start gap-12 overflow-hidden">
        {/* Layered Content Background */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none flex justify-start items-center">
          <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/80 to-surface z-10" />
          <Image src="/3d-graph-computer-illustration.jpg" alt="3D Graph" fill className="object-cover mix-blend-screen" />
        </div>

        <div className="relative z-10">
          <h2 className="text-lg md:text-2xl font-bold text-primary uppercase tracking-[0.2em] border-b-2 border-primary mb-8 pb-4 inline-block">OUR AUTHORITY</h2>
        </div>

        <div className="relative z-10 w-full lg:w-2/3 flex flex-wrap gap-x-12 md:gap-x-20 gap-y-12 md:gap-y-16 justify-start lg:justify-end">
          {[
            { icon: Award, label: "Forbes Agency" },
            { icon: ShieldCheck, label: "Google Premier" },
            { icon: Star, label: "Meta Partner" },
            { icon: Award, label: "Awwwards SOTD" }
          ].map((cred, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="flex items-center gap-4 group cursor-default"
            >
              <cred.icon className="w-8 h-8 md:w-10 md:h-10 text-primary opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300" />
              <span className="kinetic-text text-2xl md:text-4xl uppercase text-white/60 group-hover:text-white transition-colors">
                {cred.label}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 3: METHODOLOGY - BEYOND THE ALGORITHM */}
      <section className="relative py-32 px-6 md:px-12 w-full bg-surface-bright overflow-hidden border-b border-surface-variant/50">
        <div className="absolute top-0 right-0 w-full md:w-1/2 h-full opacity-5 pointer-events-none">
           <Image src="/3d-graph-computer-illustration.jpg" alt="Neural Network" fill className="object-cover mix-blend-overlay grayscale" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="flex justify-center items-center order-2 lg:order-1">
             <motion.div 
               whileHover={{ scale: 1.02 }}
               className="bg-primary text-surface p-12 relative w-full max-w-md shadow-2xl"
             >
                <div className="font-black italic text-7xl md:text-[8rem] leading-none mb-6 kinetic-text">
                  <AnimatedCounter from={0} to={94} />%
                </div>
                <p className="font-bold uppercase tracking-[0.2em] text-sm md:text-base border-t-2 border-surface pt-6">Retention rate of our growth partners since 2021.</p>
             </motion.div>
          </div>
          
          <div className="order-1 lg:order-2">
            <motion.h2 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="kinetic-text text-5xl md:text-7xl mb-16 text-white"
            >
              BEYOND THE <span className="text-primary italic">ALGORITHM</span>
            </motion.h2>
            
            <div className="space-y-12">
              {[
                { letter: "A.", title: "Neural Strategy", desc: "We don't just follow trends; we predict them using proprietary behavioral data modeling." },
                { letter: "B.", title: "Aggressive Iteration", desc: "Continuous A/B/n testing at every touchpoint. If it doesn't convert, it doesn't stay." },
                { letter: "C.", title: "Omni-Channel Synthesis", desc: "Unifying your brand voice across 12+ digital and physical touchpoints for absolute presence." }
              ].map((step, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2 }}
                  className="flex gap-6 group cursor-default"
                >
                  <span className="text-primary font-black italic text-2xl group-hover:scale-125 transition-transform origin-top">{step.letter}</span>
                  <div>
                    <h4 className="text-xl font-bold uppercase tracking-tight mb-2 text-white">{step.title}</h4>
                    <p className="text-on-surface-variant text-base leading-relaxed max-w-md">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: SCALABILITY PACKAGES - ANTI BENTO */}
      <section className="relative py-32 md:py-40 px-6 md:px-12 overflow-hidden border-b border-surface-variant/50">
        {/* Abstract Image Layer Revealed */}
        <div className="absolute inset-0 z-0 opacity-[0.25] pointer-events-none mix-blend-luminosity">
          <div className="absolute inset-0 bg-surface/80 z-10 backdrop-blur-md" />
          <Image src="/rm380-19a.jpg" alt="Tech Abstract Packages Background" fill className="object-cover grayscale contrast-200" />
        </div>

        <motion.h2 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative z-10 kinetic-text text-6xl md:text-[8vw] leading-[0.9] mb-24 md:mb-32 max-w-5xl text-primary"
        >
          SCALABILITY <span className="text-surface-variant/50 hidden md:inline">/</span><br className="md:hidden" /> PACKAGES
        </motion.h2>

        {/* Instead of a clean grid, we use an overlapping, staggered stack */}
        <div className="relative z-10 w-full flex flex-col gap-12 lg:gap-0 lg:flex-row lg:items-center lg:justify-center">
          
          <PackageCard 
            num="01" 
            title="STARTER" 
            price="$4.5k" 
            desc="Essential market penetration and brand foundation algorithm architecture."
            features={["SEO Foundation", "Core Content Engine", "2 Social Channels"]}
            className="lg:w-[32%] lg:-mr-16 z-10 lg:translate-y-16"
            watermarkPos="left"
          />

          <PackageCard 
            num="02" 
            title="GROWTH" 
            price="$8.0k" 
            desc="Aggressive expansion through multi-channel dominance and automated metrics."
            features={["Full Funnel Strategy", "Video Production", "Paid Media MGMT"]}
            isPopular
            className="lg:w-[36%] z-30 shadow-[0_0_80px_rgba(255,232,142,0.15)] border-2 border-primary/30 bg-surface-container"
            watermarkPos="center"
          />

          <PackageCard 
            num="03" 
            title="PREMIUM" 
            price="$15k" 
            desc="Concierge-level strategy and full-stack production directly managed by leadership."
            features={["Dedicated Creative", "Custom Tech Solutions", "Global PR Network"]}
            className="lg:w-[32%] lg:-ml-16 z-20 lg:-translate-y-12"
            watermarkPos="right"
          />

        </div>
      </section>

      {/* SECTION 5: CONTACT CONSULT FORM */}
      <section className="relative py-32 px-6 md:px-12 bg-primary text-surface overflow-hidden">
        <div className="relative z-10 max-w-5xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">
          <div className="w-full lg:w-1/2">
            <h2 className="text-[12vw] sm:text-7xl lg:text-8xl font-black italic leading-[0.8] tracking-tighter mb-8 kinetic-text">
              READY TO <br /> DOMINATE?
            </h2>
            <p className="text-surface border-l-4 border-surface pl-6 font-bold uppercase tracking-widest text-sm md:text-base leading-relaxed">
              Book your initial strategy audit.<br />
              We selectively partner with brands positioned for hyper-growth.
            </p>
          </div>

          <div className="w-full lg:w-1/2">
            <form className="w-full space-y-6">
              <div className="flex flex-col md:flex-row gap-6 w-full">
                <input 
                  type="text" 
                  placeholder="YOUR NAME" 
                  className="w-full bg-surface/10 border-none px-6 py-5 md:py-6 text-surface placeholder:text-surface/60 font-black uppercase text-sm md:text-base focus:ring-0 focus:outline-none focus:bg-surface/20 transition-all rounded-none"
                />
                <input 
                  type="email" 
                  placeholder="WORK EMAIL" 
                  className="w-full bg-surface/10 border-none px-6 py-5 md:py-6 text-surface placeholder:text-surface/60 font-black uppercase text-sm md:text-base focus:ring-0 focus:outline-none focus:bg-surface/20 transition-all rounded-none"
                />
              </div>

              <select defaultValue="" className="w-full bg-surface/10 border-none px-6 py-5 md:py-6 text-surface font-black uppercase text-sm md:text-base focus:ring-0 focus:outline-none focus:bg-surface/20 transition-all rounded-none appearance-none cursor-pointer">
                <option value="" disabled className="bg-primary text-surface">MONTHLY REVENUE TIER</option>
                <option className="bg-primary text-surface">MONTHLY REVENUE: $10k - $50k</option>
                <option className="bg-primary text-surface">MONTHLY REVENUE: $50k - $250k</option>
                <option className="bg-primary text-surface">MONTHLY REVENUE: $250k+</option>
              </select>

              <textarea 
                rows={4} 
                placeholder="PROJECT GOALS (BE BRUTALLY HONEST)" 
                className="w-full bg-surface/10 border-none px-6 py-5 md:py-6 text-surface placeholder:text-surface/60 font-black uppercase text-sm md:text-base focus:ring-0 focus:outline-none focus:bg-surface/20 transition-all rounded-none resize-none"
              />

              <motion.button 
                whileHover={{ scale: 1.02, backgroundColor: "#000000", color: "#ffe88e" }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-surface text-primary py-6 md:py-8 px-8 font-black text-xl uppercase tracking-[0.2em] flex items-center justify-center gap-6 group transition-colors"
                type="button"
              >
                REQUEST AUDIT
                <Rocket className="w-6 h-6 group-hover:-translate-y-2 group-hover:translate-x-2 transition-transform" />
              </motion.button>
            </form>
          </div>
        </div>

        {/* Decorative Overlay */}
        <div className="absolute -bottom-20 -right-20 text-[20rem] font-black italic text-surface/5 select-none pointer-events-none kinetic-text leading-none">
          606
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-surface-container py-20 px-6 md:px-12 border-t border-surface-variant/30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-16">
          <div className="flex flex-col gap-6 w-full lg:w-1/3">
            <Link href="/">
              <img src="/logo606letterswhite.png" alt="606 Agency Logo" className="h-24 md:h-32 lg:h-40 w-auto object-contain self-start drop-shadow-2xl cursor-pointer hover:scale-105 transition-transform" />
            </Link>
            <p className="text-white/70 font-bold uppercase tracking-widest text-xs md:text-sm leading-relaxed max-w-xs mt-4 hover:text-white transition-colors cursor-default">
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
          <div className="flex gap-8">
            <span className="hover:text-primary cursor-pointer transition-colors">PRIVACY</span>
            <span className="hover:text-primary cursor-pointer transition-colors">TERMS</span>
          </div>
        </div>
      </footer>

    </div>
  );
}

{/* Marquee Helper Component */}
const MarqueeItem = () => (
  <span className="mx-8 flex items-center gap-8">
    <span>BEYOND THE ALGORITHM</span>
    <span className="text-surface border-2 border-surface rounded-full p-2 h-4 w-4 flex items-center justify-center pointer-events-none"></span>
    <span>DIGITAL DISRUPTION</span>
    <span className="text-surface border-2 border-surface rounded-full p-2 h-4 w-4 flex items-center justify-center pointer-events-none"></span>
    <span>KINETIC STRATEGY</span>
    <span className="text-surface border-2 border-surface rounded-full p-2 h-4 w-4 flex items-center justify-center pointer-events-none"></span>
  </span>
);

interface PackageProps {
  num: string;
  title: string;
  price: string;
  desc: string;
  features: string[];
  isPopular?: boolean;
  className?: string;
  watermarkPos?: "left" | "right" | "center";
}

function PackageCard({ num, title, price, desc, features, isPopular, className = "", watermarkPos = "right" }: PackageProps) {
  const alignClass = 
    watermarkPos === "left" ? "-bottom-16 -left-12" : 
    watermarkPos === "center" ? "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30" : 
    "-bottom-16 -right-8";

  return (
    <motion.div 
      whileHover={{ y: -16, zIndex: 50, transition: { type: "spring", stiffness: 300, damping: 20 } }}
      viewport={{ once: true }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      className={`relative bg-surface p-10 md:p-14 border border-surface-variant group overflow-hidden ${className}`}
    >
      <div className={`absolute ${alignClass} z-0 text-white/10 group-hover:scale-110 group-hover:text-primary/20 transition-all duration-700 select-none pointer-events-none`}>
        <span className="text-[16rem] leading-none font-black italic kinetic-text">
          {num}
        </span>
      </div>

      <div className="relative z-10 flex flex-col h-full">
        {isPopular && (
          <span className="inline-block bg-primary text-surface text-xs font-black uppercase tracking-[0.2em] px-4 py-2 mb-10 self-start shadow-[0_0_20px_rgba(255,232,142,0.4)]">
            Dominant Choice
          </span>
        )}
        
        <h3 className="kinetic-text text-5xl mb-6 text-white group-hover:text-primary transition-colors">{title}</h3>
        <p className="text-white/70 font-medium text-base md:text-lg leading-relaxed mb-12 max-w-sm">{desc}</p>
        
        <div className="text-6xl md:text-7xl font-black italic mb-12 kinetic-text text-primary">
          {price}<span className="text-2xl text-white/50 tracking-widest not-italic font-body">/MO</span>
        </div>

        <ul className="space-y-6 mb-16 flex-grow">
          {features.map((f: string, i: number) => (
            <li key={i} className="flex items-center gap-5 text-sm md:text-base font-bold uppercase tracking-widest text-white/90">
              <CheckCircle2 className="text-primary w-6 h-6 shrink-0" />
              {f}
            </li>
          ))}
        </ul>

        <button className={`w-full py-6 font-black uppercase tracking-[0.2em] text-sm md:text-base transition-all flex justify-center items-center gap-4 ${
          isPopular ? "bg-primary text-surface hover:bg-white" : "border border-primary text-primary hover:bg-primary hover:text-surface"
        }`}>
          Select {title}
          <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
}

function AnimatedCounter({ from, to }: { from: number; to: number }) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(nodeRef, { once: true, margin: "-50px" });
  const [displayValue, setDisplayValue] = useState(from);

  useEffect(() => {
    if (isInView) {
      const controls = animate(from, to, {
        duration: 2.5,
        ease: [0.16, 1, 0.3, 1],
        onUpdate(value) {
          setDisplayValue(Math.round(value));
        }
      });
      return () => controls.stop();
    }
  }, [isInView, from, to]);

  return <span ref={nodeRef}>{displayValue}</span>;
}
