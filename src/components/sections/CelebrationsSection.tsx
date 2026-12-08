import Image from "next/image";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import GoldDivider from "@/components/ui/GoldDivider";
import Button from "@/components/ui/Button";
import { celebrations } from "@/lib/data";

export default function CelebrationsSection() {
  return (
    <section
      id="celebrations"
      className="bg-[var(--color-bg-secondary)] py-20 lg:py-28"
      aria-label="Celebrations at Atlas Club"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <AnimatedSection>
            <SectionLabel centered>Every Occasion</SectionLabel>
            <GoldDivider centered className="mb-8" />
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[var(--color-ivory)] mb-4">
              Celebrate Every Milestone
            </h2>
            <p className="font-sans text-sm text-[var(--color-muted)] max-w-xl mx-auto leading-relaxed">
              From intimate moments to grand celebrations, Atlas Club provides
              an extraordinary setting for every occasion.
            </p>
          </AnimatedSection>
        </div>

        {/* Featured — Weddings (large) */}
        <AnimatedSection className="mb-6">
          <article
            className="relative overflow-hidden group cursor-default min-h-[400px] lg:min-h-[500px]"
            aria-label="Weddings at Atlas Club"
          >
            <Image
              src="/images/hero/atlas-hero.png"
              alt="Weddings at Atlas Club — a magnificent setting for the most beautiful day of your life"
              fill
              quality={90}
              className="object-cover object-[center_30%] transition-transform duration-1000 group-hover:scale-105"
              sizes="100vw"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to right, rgba(10,10,10,0.9) 0%, rgba(10,10,10,0.5) 50%, rgba(10,10,10,0.2) 100%)",
              }}
              aria-hidden="true"
            />
            <div className="relative z-10 p-10 lg:p-16 max-w-xl flex flex-col justify-end h-full">
              <SectionLabel>Signature Event</SectionLabel>
              <GoldDivider className="mb-6" />
              <h3 className="font-serif text-5xl lg:text-6xl text-[var(--color-ivory)] mb-2">
                {celebrations[0].title}
              </h3>
              <p className="font-serif text-xl italic text-[var(--color-gold)] mb-5">
                {celebrations[0].subtitle}
              </p>
              <p className="font-sans text-sm text-[var(--color-muted)] leading-relaxed mb-8 max-w-sm">
                {celebrations[0].description}
              </p>
              <Button href="#contact" variant="outline" id="weddings-enquire-btn">
                Plan Your Wedding
              </Button>
            </div>
          </article>
        </AnimatedSection>

        {/* Grid — other celebrations */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {celebrations.slice(1).map((celebration, index) => (
            <AnimatedSection key={celebration.id} delay={index * 0.08}>
              <article
                className="group relative overflow-hidden border border-[var(--color-border)] hover:border-[var(--color-gold)] transition-all duration-500"
                aria-label={`${celebration.title} at Atlas Club`}
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src="/images/hero/atlas-hero.png"
                    alt={`${celebration.title} at Atlas Club — ${celebration.description.substring(0, 80)}...`}
                    fill
                    quality={80}
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"
                    aria-hidden="true"
                  />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="font-sans text-[0.6rem] tracking-[0.3em] uppercase text-[var(--color-gold)] mb-2">
                    {celebration.subtitle}
                  </p>
                  <h3 className="font-serif text-2xl text-[var(--color-ivory)] mb-3">
                    {celebration.title}
                  </h3>
                  <p className="font-sans text-xs text-[var(--color-muted)] leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300 max-h-0 group-hover:max-h-20 overflow-hidden">
                    {celebration.description}
                  </p>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>

        {/* CTA */}
        <AnimatedSection className="text-center mt-14">
          <Button href="#contact" variant="primary" id="celebrations-enquire-btn">
            Enquire About Your Event
          </Button>
        </AnimatedSection>
      </div>
    </section>
  );
}
