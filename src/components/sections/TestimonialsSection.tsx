import { Star } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import GoldDivider from "@/components/ui/GoldDivider";
import { testimonials } from "@/lib/data";

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="bg-[var(--color-bg-primary)] py-20 lg:py-28"
      aria-label="Guest testimonials"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <AnimatedSection>
            <SectionLabel centered>Testimonials</SectionLabel>
            <GoldDivider centered className="mb-8" />
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[var(--color-ivory)] mb-4">
              Voices of Our Guests
            </h2>
            <p className="font-sans text-xs text-[var(--color-muted)] opacity-60 italic mt-4 max-w-md mx-auto leading-relaxed">
              Genuine testimonials from celebrations hosted at Atlas Club will be featured here.
              We do not publish fabricated reviews.
            </p>
          </AnimatedSection>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <AnimatedSection key={testimonial.id} delay={index * 0.1}>
              <article
                className={`relative p-8 border border-[var(--color-border)] bg-[var(--color-bg-secondary)] ${
                  testimonial.isPlaceholder ? "opacity-50" : ""
                }`}
                aria-label={testimonial.isPlaceholder ? "Testimonial placeholder" : `Testimonial from ${testimonial.name}`}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-6" aria-label={`${testimonial.rating} stars`}>
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className="text-[var(--color-gold)] fill-[var(--color-gold)]"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                {/* Opening quote */}
                <div
                  className="font-serif text-6xl text-[var(--color-gold)] leading-none mb-4 opacity-30 select-none"
                  aria-hidden="true"
                >
                  &ldquo;
                </div>

                {/* Quote */}
                <blockquote>
                  <p className="font-serif text-lg italic text-[var(--color-muted)] leading-relaxed mb-6">
                    {testimonial.quote}
                  </p>
                </blockquote>

                <GoldDivider className="mb-5" />

                {/* Attribution */}
                <div>
                  <p className="font-serif text-[var(--color-ivory)]">
                    {testimonial.name}
                  </p>
                  <p className="font-sans text-xs tracking-widest uppercase text-[var(--color-gold)] mt-1">
                    {testimonial.event}
                  </p>
                </div>

                {testimonial.isPlaceholder && (
                  <div
                    className="absolute top-3 right-3 font-sans text-[0.5rem] tracking-widest uppercase text-[var(--color-muted)] opacity-40 border border-[var(--color-border)] px-2 py-0.5"
                    aria-label="Placeholder content"
                  >
                    Placeholder
                  </div>
                )}
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
