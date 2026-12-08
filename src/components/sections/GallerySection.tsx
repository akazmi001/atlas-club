"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import GoldDivider from "@/components/ui/GoldDivider";
import { galleryImages, galleryCategories, type GalleryCategory } from "@/lib/data";

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [lightboxImage, setLightboxImage] = useState<number | null>(null);

  const filtered =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const openLightbox = useCallback((id: number) => {
    setLightboxImage(id);
    document.body.style.overflow = "hidden";
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxImage(null);
    document.body.style.overflow = "";
  }, []);

  const lightboxImg = galleryImages.find((img) => img.id === lightboxImage);

  return (
    <section
      id="gallery"
      className="bg-[var(--color-bg-primary)] py-20 lg:py-28"
      aria-label="Atlas Club photo gallery"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <AnimatedSection>
            <SectionLabel centered>Gallery</SectionLabel>
            <GoldDivider centered className="mb-8" />
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[var(--color-ivory)] mb-4">
              Moments Captured
            </h2>
            <p className="font-sans text-sm text-[var(--color-muted)] max-w-lg mx-auto leading-relaxed">
              A glimpse into the celebrations and extraordinary moments at Atlas Club.
            </p>
          </AnimatedSection>
        </div>

        {/* Category Filter */}
        <AnimatedSection className="flex flex-wrap justify-center gap-3 mb-12">
          {galleryCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`font-sans text-xs tracking-[0.2em] uppercase px-5 py-2.5 border transition-all duration-300 ${
                activeCategory === category
                  ? "border-[var(--color-gold)] bg-[var(--color-gold)] text-[#101010]"
                  : "border-[var(--color-border)] text-[var(--color-muted)] hover:border-[var(--color-gold)] hover:text-[var(--color-ivory)]"
              }`}
              aria-pressed={activeCategory === category}
              id={`gallery-filter-${category.toLowerCase()}`}
            >
              {category}
            </button>
          ))}
        </AnimatedSection>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map((image, index) => (
            <AnimatedSection
              key={image.id}
              delay={index * 0.06}
              className={`${image.span === "wide" ? "sm:col-span-2" : ""}`}
            >
              <button
                className="relative w-full overflow-hidden group cursor-zoom-in"
                onClick={() => openLightbox(image.id)}
                aria-label={`View larger: ${image.alt}`}
                id={`gallery-item-${image.id}`}
              >
                <div
                  className={`relative w-full ${
                    image.span === "wide" ? "aspect-[16/8]" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    quality={85}
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes={
                      image.span === "wide"
                        ? "(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 66vw"
                        : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    }
                  />
                  {/* Overlay on hover */}
                  <div
                    className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500 flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <ZoomIn
                      size={28}
                      className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-75 group-hover:scale-100 transform"
                    />
                  </div>
                  {/* Category badge */}
                  <div className="absolute top-3 left-3 font-sans text-[0.6rem] tracking-[0.2em] uppercase px-2.5 py-1 bg-black/60 text-[var(--color-gold)] border border-[var(--color-border)] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {image.category}
                  </div>
                </div>
              </button>
            </AnimatedSection>
          ))}
        </div>

        {/* Placeholder notice */}
        <AnimatedSection className="mt-10 text-center">
          <p className="font-sans text-xs text-[var(--color-muted)] opacity-50 italic">
            Gallery currently features venue photographs. Additional event photography will be added soon.
          </p>
        </AnimatedSection>
      </div>

      {/* Lightbox */}
      {lightboxImage !== null && lightboxImg && (
        <div
          className="gallery-overlay fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery lightbox: ${lightboxImg.alt}`}
        >
          <button
            className="absolute top-6 right-6 text-white/80 hover:text-[var(--color-gold)] transition-colors z-10"
            onClick={closeLightbox}
            aria-label="Close lightbox"
            id="lightbox-close"
          >
            <X size={28} />
          </button>
          <div
            className="relative max-w-5xl w-full max-h-[85vh] aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightboxImg.src}
              alt={lightboxImg.alt}
              fill
              quality={95}
              className="object-contain"
              sizes="90vw"
            />
          </div>
          <p className="absolute bottom-6 left-0 right-0 text-center font-sans text-xs text-white/50 tracking-widest uppercase">
            {lightboxImg.category}
          </p>
        </div>
      )}
    </section>
  );
}
