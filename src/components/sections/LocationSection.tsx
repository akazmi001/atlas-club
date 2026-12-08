import { MapPin, Navigation } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import GoldDivider from "@/components/ui/GoldDivider";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/lib/config";

export default function LocationSection() {
  return (
    <section
      id="location"
      className="bg-[var(--color-bg-secondary)] py-20 lg:py-28"
      aria-label="Atlas Club location and directions"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <AnimatedSection>
            <SectionLabel centered>Find Us</SectionLabel>
            <GoldDivider centered className="mb-8" />
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[var(--color-ivory)]">
              Find Your Way to Atlas Club.
            </h2>
          </AnimatedSection>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          {/* Map Embed */}
          <AnimatedSection direction="left" className="lg:col-span-3">
            <div className="relative overflow-hidden border border-[var(--color-border)]">
              <div className="aspect-[4/3] relative bg-[var(--color-bg-primary)]">
                <iframe
                  title="Atlas Club location on Google Maps"
                  src={`https://maps.google.com/maps?q=${siteConfig.coordinates.lat},${siteConfig.coordinates.lng}&z=15&output=embed`}
                  className="absolute inset-0 w-full h-full grayscale contrast-125 opacity-90"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                {/* Overlay tint for dark theme */}
                <div
                  className="absolute inset-0 bg-[var(--color-gold)] opacity-5 pointer-events-none"
                  aria-hidden="true"
                />
              </div>
            </div>
          </AnimatedSection>

          {/* Location Info */}
          <AnimatedSection direction="right" delay={0.1} className="lg:col-span-2">
            <div className="space-y-8">
              {/* Address Card */}
              <div className="border border-[var(--color-border)] p-8 bg-[var(--color-bg-primary)]">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-10 h-10 border border-[var(--color-border)] flex items-center justify-center">
                    <MapPin size={16} className="text-[var(--color-gold)]" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl text-[var(--color-ivory)] mb-1">
                      Atlas Club
                    </h3>
                    <GoldDivider className="mb-4" />
                    <address className="font-sans text-sm text-[var(--color-muted)] not-italic leading-loose">
                      Bijli Bamba Bypass,<br />
                      Meerut, Uttar Pradesh<br />
                      250002, India
                    </address>
                  </div>
                </div>

                {/* Coordinates */}
                <div className="border-t border-[var(--color-border)] pt-5 mt-5">
                  <p className="font-sans text-[0.6rem] tracking-[0.2em] uppercase text-[var(--color-muted)] mb-2">
                    GPS Coordinates
                  </p>
                  <p className="font-mono text-xs text-[var(--color-gold)]">
                    {siteConfig.coordinates.lat}, {siteConfig.coordinates.lng}
                  </p>
                </div>
              </div>

              {/* Directions CTA */}
              <div className="space-y-3">
                <Button
                  href={siteConfig.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  className="w-full justify-center gap-3"
                  id="location-get-directions-btn"
                >
                  <Navigation size={14} aria-hidden="true" />
                  Get Directions
                </Button>
                <Button
                  href="#contact"
                  variant="outline"
                  className="w-full justify-center"
                  id="location-enquire-btn"
                >
                  Enquire About a Visit
                </Button>
              </div>

              {/* Info note */}
              <p className="font-sans text-xs text-[var(--color-muted)] opacity-50 leading-relaxed">
                Atlas Club is conveniently located on Bijli Bamba Bypass, easily accessible from Meerut city centre and surrounding areas.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
