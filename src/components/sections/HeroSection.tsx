"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Button from "@/components/ui/Button";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] lg:min-h-screen flex flex-col items-center justify-center overflow-hidden"
      aria-label="Atlas Club hero — Where extraordinary celebrations begin"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero/atlas-hero.png"
          alt="Atlas Club, Meerut — illuminated wedding venue at night with decorated banquet tables and guests celebrating"
          fill
          priority
          quality={95}
          className="object-cover object-[center_35%]"
          sizes="100vw"
        />
        {/* Multi-layer overlay for cinematic depth */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(10,10,10,0.55) 0%, rgba(10,10,10,0.3) 40%, rgba(10,10,10,0.55) 70%, rgba(10,10,10,0.88) 100%)",
          }}
          aria-hidden="true"
        />
        {/* Vignette sides */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 50%, rgba(10,10,10,0.5) 100%)",
          }}
          aria-hidden="true"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
        {/* Pre-heading label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block font-sans text-[0.6rem] tracking-[0.4em] uppercase text-[var(--color-gold)] mb-6 px-4 py-1.5 border border-[var(--color-border)] bg-black/20 backdrop-blur-sm">
            Meerut&apos;s Premier Wedding Destination
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[var(--color-ivory)] leading-[1.05] mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          Where Extraordinary
          <br />
          <em className="text-[var(--color-gold)] not-italic">
            Celebrations Begin.
          </em>
        </motion.h1>

        {/* Gold Divider */}
        <motion.div
          className="flex items-center gap-4 mb-8"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-[var(--color-gold)]" aria-hidden="true" />
          <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-gold)]" aria-hidden="true" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-[var(--color-gold)]" aria-hidden="true" />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          className="font-sans text-base sm:text-lg text-[var(--color-muted)] max-w-xl mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          An extraordinary setting for weddings, celebrations and unforgettable moments.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <Button
            href="#spaces"
            variant="outline"
            className="min-w-[200px]"
            id="hero-explore-btn"
          >
            Explore Our Venue
          </Button>
          <Button
            href="#contact"
            variant="primary"
            className="min-w-[200px]"
            id="hero-enquire-btn"
          >
            Enquire Now
          </Button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.4 }}
        aria-hidden="true"
      >
        <span className="font-sans text-[0.55rem] tracking-[0.3em] uppercase text-[var(--color-muted)]">
          Scroll
        </span>
        <div className="scroll-indicator">
          <ChevronDown size={18} className="text-[var(--color-gold)]" />
        </div>
      </motion.div>
    </section>
  );
}
