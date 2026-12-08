import {
  Building2,
  TreePalm,
  Sparkles,
  Users,
  MapPin,
  CalendarCheck,
} from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import GoldDivider from "@/components/ui/GoldDivider";
import { experienceFeatures } from "@/lib/data";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  "building-2": Building2,
  "tree-palm": TreePalm,
  sparkles: Sparkles,
  users: Users,
  "map-pin": MapPin,
  "calendar-check": CalendarCheck,
};

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="bg-[var(--color-bg-secondary)] py-20 lg:py-28 overflow-hidden"
      aria-label="The Atlas Club experience"
    >
      {/* Background decorative text */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="font-serif text-[20vw] text-white opacity-[0.015] leading-none"
        >
          ATLAS
        </span>
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <AnimatedSection>
            <SectionLabel centered>What We Offer</SectionLabel>
            <GoldDivider centered className="mb-8" />
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[var(--color-ivory)] mb-4">
              The Atlas Experience
            </h2>
            <p className="font-sans text-sm text-[var(--color-muted)] max-w-xl mx-auto leading-relaxed">
              Everything you need for a celebration that exceeds every expectation.
            </p>
          </AnimatedSection>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {experienceFeatures.map((feature, index) => {
            const Icon = iconMap[feature.icon] || Sparkles;
            return (
              <AnimatedSection
                key={feature.title}
                delay={index * 0.08}
                direction="up"
              >
                <article
                  className="group relative p-8 border border-[var(--color-border)] bg-[var(--color-bg-primary)] hover:border-[var(--color-gold)] transition-all duration-500 hover:bg-[rgba(198,164,106,0.03)]"
                  aria-label={feature.title}
                >
                  {/* Icon */}
                  <div className="mb-6">
                    <div className="inline-flex items-center justify-center w-12 h-12 border border-[var(--color-border)] group-hover:border-[var(--color-gold)] transition-colors duration-500">
                      <Icon
                        size={20}
                        className="text-[var(--color-gold)] group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="font-serif text-xl text-[var(--color-ivory)] mb-3 group-hover:text-[var(--color-gold)] transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <GoldDivider className="mb-4" />
                  <p className="font-sans text-sm text-[var(--color-muted)] leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Corner accent */}
                  <div
                    className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-[var(--color-gold)] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    aria-hidden="true"
                  />
                </article>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
