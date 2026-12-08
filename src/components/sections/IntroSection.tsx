import Image from "next/image";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import GoldDivider from "@/components/ui/GoldDivider";

export default function IntroSection() {
  return (
    <section
      id="about"
      className="bg-[var(--color-bg-secondary)] py-20 lg:py-28"
      aria-label="About Atlas Club"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Image side */}
          <AnimatedSection direction="left" className="relative">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/hero/atlas-hero.png"
                alt="Atlas Club venue — the illuminated building and beautifully arranged event space"
                fill
                quality={90}
                className="object-cover object-[center_20%]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Decorative frame */}
              <div
                className="absolute inset-4 border border-[var(--color-border)] pointer-events-none z-10"
                aria-hidden="true"
              />
            </div>
            {/* Decorative gold corner accent */}
            <div
              className="absolute -bottom-4 -right-4 w-20 h-20 border-b-2 border-r-2 border-[var(--color-gold)] opacity-60"
              aria-hidden="true"
            />
            <div
              className="absolute -top-4 -left-4 w-20 h-20 border-t-2 border-l-2 border-[var(--color-gold)] opacity-60"
              aria-hidden="true"
            />
          </AnimatedSection>

          {/* Text side */}
          <div>
            <AnimatedSection delay={0.1}>
              <SectionLabel>Welcome to Atlas Club</SectionLabel>
              <GoldDivider className="mb-8" />
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-5xl xl:text-6xl text-[var(--color-ivory)] leading-tight mb-8">
                More Than a Venue.
                <br />
                <span className="text-[var(--color-gold)]">A Place for Memories.</span>
              </h2>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <div className="space-y-5 font-sans text-[var(--color-muted)] leading-relaxed">
                <p>
                  Nestled on Bijli Bamba Bypass in the heart of Meerut, Atlas Club
                  stands as a distinguished destination for life&apos;s most meaningful
                  celebrations. Our venue brings together the grandeur of an indoor
                  banquet hall and the natural beauty of an outdoor wedding lawn —
                  creating a setting that is both magnificent and intimate.
                </p>
                <p>
                  Every celebration at Atlas Club is treated as a unique story waiting
                  to be told. From the warm golden lights that illuminate our façade to
                  the elegantly arranged spaces within, every detail is thoughtfully
                  considered to create an atmosphere of sophistication and warmth.
                </p>
                <p>
                  Whether you are planning a traditional wedding, a grand reception, or
                  an intimate gathering, Atlas Club provides the ideal backdrop for
                  moments that will be cherished for generations.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.4} className="mt-10">
              <div className="grid grid-cols-2 gap-6">
                <div className="border-l-2 border-[var(--color-gold)] pl-5">
                  <p className="font-serif text-3xl text-[var(--color-ivory)] mb-1">Indoor</p>
                  <p className="font-sans text-xs tracking-widest uppercase text-[var(--color-muted)]">Banquet Hall</p>
                </div>
                <div className="border-l-2 border-[var(--color-gold)] pl-5">
                  <p className="font-serif text-3xl text-[var(--color-ivory)] mb-1">Outdoor</p>
                  <p className="font-sans text-xs tracking-widest uppercase text-[var(--color-muted)]">Wedding Lawn</p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
