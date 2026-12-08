import Image from "next/image";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import GoldDivider from "@/components/ui/GoldDivider";
import Button from "@/components/ui/Button";

const spaces = [
  {
    id: "banquet",
    label: "Indoor Space",
    title: "The Banquet",
    subtitle: "Grand Indoor Celebrations",
    description:
      "Step into an elegantly appointed indoor space where grand celebrations come alive. Our banquet hall offers a sophisticated setting for weddings, receptions, and private gatherings — combining regal ambiance with warm, intimate service.",
    imageSrc: "/images/hero/atlas-hero.png",
    imageAlt: "Atlas Club indoor banquet hall — elegantly decorated with lights for a grand celebration",
    imagePosition: "object-[center_15%]",
    ctaHref: "#contact",
  },
  {
    id: "lawn",
    label: "Outdoor Space",
    title: "The Wedding Lawn",
    subtitle: "Open-Air Celebrations",
    description:
      "Our sprawling outdoor lawn transforms into a magical setting under the open sky. With the Atlas Club building as a stunning illuminated backdrop, the wedding lawn creates an enchanting atmosphere for ceremonies and receptions alike.",
    imageSrc: "/images/hero/atlas-hero.png",
    imageAlt: "Atlas Club wedding lawn — open-air celebration space with the illuminated venue as backdrop",
    imagePosition: "object-[center_50%]",
    ctaHref: "#contact",
  },
];

export default function SpacesSection() {
  return (
    <section
      id="spaces"
      className="bg-[var(--color-bg-primary)] py-20 lg:py-28"
      aria-label="Our event spaces"
    >
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <AnimatedSection>
          <SectionLabel centered>Our Spaces</SectionLabel>
          <GoldDivider centered className="mb-8" />
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[var(--color-ivory)]">
            Two Extraordinary Settings
          </h2>
        </AnimatedSection>
      </div>

      {/* Spaces */}
      <div className="space-y-0">
        {spaces.map((space, index) => (
          <article
            key={space.id}
            className={`grid grid-cols-1 lg:grid-cols-2 min-h-[70vh] ${
              index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
            }`}
            aria-label={space.title}
          >
            {/* Image */}
            <div
              className={`relative overflow-hidden ${
                index % 2 === 1 ? "lg:col-start-2" : ""
              }`}
            >
              <div className="relative h-72 lg:h-full min-h-[400px]">
                <Image
                  src={space.imageSrc}
                  alt={space.imageAlt}
                  fill
                  quality={90}
                  className={`object-cover transition-transform duration-700 hover:scale-105 ${space.imagePosition}`}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent lg:bg-none"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Content */}
            <div
              className={`bg-[var(--color-bg-secondary)] flex items-center ${
                index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""
              }`}
            >
              <div className="px-8 py-12 lg:px-16 lg:py-20 max-w-lg">
                <AnimatedSection delay={0.1} direction={index % 2 === 0 ? "right" : "left"}>
                  <SectionLabel>{space.label}</SectionLabel>
                  <GoldDivider className="mb-8" />
                  <h3 className="font-serif text-4xl lg:text-5xl text-[var(--color-ivory)] mb-2">
                    {space.title}
                  </h3>
                  <p className="font-serif text-lg italic text-[var(--color-gold)] mb-6">
                    {space.subtitle}
                  </p>
                  <p className="font-sans text-sm text-[var(--color-muted)] leading-relaxed mb-10">
                    {space.description}
                  </p>
                  <Button
                    href={space.ctaHref}
                    variant="outline"
                    id={`explore-${space.id}-btn`}
                  >
                    Enquire About This Space
                  </Button>
                </AnimatedSection>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
