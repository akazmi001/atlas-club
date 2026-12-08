/**
 * Atlas Club — Content Data
 * Edit this file to update website content without touching UI components.
 */

// ─── Navigation ──────────────────────────────────────────────────────────────

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "#about" },
  { label: "Our Venue", href: "#spaces" },
  { label: "Gallery", href: "#gallery" },
  { label: "Celebrations", href: "#celebrations" },
  { label: "Contact", href: "#contact" },
];

// ─── Experience Features ──────────────────────────────────────────────────────

export type ExperienceFeature = {
  icon: string;
  title: string;
  description: string;
};

export const experienceFeatures: ExperienceFeature[] = [
  {
    icon: "building-2",
    title: "Grand Indoor Banquet",
    description:
      "An elegantly appointed indoor hall designed for grand celebrations, with sophisticated décor and exceptional ambiance.",
  },
  {
    icon: "tree-palm",
    title: "Outdoor Wedding Lawn",
    description:
      "A sprawling open-air lawn setting that transforms into a magical backdrop for weddings and outdoor receptions.",
  },
  {
    icon: "sparkles",
    title: "Custom Event Décor",
    description:
      "Personalised decoration arrangements tailored to match your vision, theme, and style.",
  },
  {
    icon: "users",
    title: "Weddings & Receptions",
    description:
      "From intimate gatherings to grand celebrations, Atlas Club provides a distinguished setting for every occasion.",
  },
  {
    icon: "map-pin",
    title: "Prime Location",
    description:
      "Conveniently located on Bijli Bamba Bypass, Meerut — easily accessible for guests from across the region.",
  },
  {
    icon: "calendar-check",
    title: "Personalised Planning",
    description:
      "Our team works closely with you to ensure every detail of your event is planned and executed with care.",
  },
];

// ─── Celebration Categories ───────────────────────────────────────────────────

export type Celebration = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageHint: string;
};

export const celebrations: Celebration[] = [
  {
    id: "weddings",
    title: "Weddings",
    subtitle: "Begin Your Forever",
    description:
      "Let Atlas Club be the canvas for the most beautiful day of your life. Our magnificent spaces provide the perfect setting for a truly unforgettable wedding celebration.",
    imageHint: "wedding ceremony",
  },
  {
    id: "receptions",
    title: "Receptions",
    subtitle: "Celebrate in Style",
    description:
      "Welcome your guests to an evening of elegance and joy. Our venue transforms into a spectacular reception hall, creating memories that last a lifetime.",
    imageHint: "wedding reception",
  },
  {
    id: "engagements",
    title: "Engagements",
    subtitle: "Mark the Moment",
    description:
      "Celebrate your promise to each other in a setting that reflects your love story. From intimate ceremonies to grand celebrations, we create the perfect engagement experience.",
    imageHint: "engagement ceremony",
  },
  {
    id: "birthdays",
    title: "Birthdays & Anniversaries",
    subtitle: "Milestone Celebrations",
    description:
      "Whether it's a milestone birthday or a cherished anniversary, Atlas Club provides an extraordinary setting to honour life's most precious moments.",
    imageHint: "birthday celebration",
  },
  {
    id: "corporate",
    title: "Corporate Events",
    subtitle: "Professional Excellence",
    description:
      "Elevate your corporate gatherings with our sophisticated venue. From conferences and product launches to team celebrations, we provide the ideal professional environment.",
    imageHint: "corporate event",
  },
];

// ─── Gallery Categories ───────────────────────────────────────────────────────

export type GalleryCategory = "All" | "Venue" | "Weddings" | "Decorations" | "Celebrations";

export const galleryCategories: GalleryCategory[] = [
  "All",
  "Venue",
  "Weddings",
  "Decorations",
  "Celebrations",
];

export type GalleryImage = {
  id: number;
  src: string;
  alt: string;
  category: Exclude<GalleryCategory, "All">;
  span?: "normal" | "wide" | "tall";
};

// Using the hero image with different cropping hints
// Add more images here as they become available
export const galleryImages: GalleryImage[] = [
  {
    id: 1,
    src: "/images/hero/atlas-hero.png",
    alt: "Atlas Club venue — illuminated banquet lawn with decorated tables and guests at a grand wedding event",
    category: "Venue",
    span: "wide",
  },
  {
    id: 2,
    src: "/images/hero/atlas-hero.png",
    alt: "Atlas Club — beautifully decorated outdoor wedding lawn at night",
    category: "Weddings",
    span: "normal",
  },
  {
    id: 3,
    src: "/images/hero/atlas-hero.png",
    alt: "Atlas Club — grand event setup with floral decorations and elegant table arrangements",
    category: "Decorations",
    span: "normal",
  },
  {
    id: 4,
    src: "/images/hero/atlas-hero.png",
    alt: "Atlas Club — guests celebrating at a reception event under golden lights",
    category: "Celebrations",
    span: "normal",
  },
  {
    id: 5,
    src: "/images/hero/atlas-hero.png",
    alt: "Atlas Club — the illuminated main building facade adorned with fairy lights",
    category: "Venue",
    span: "normal",
  },
  {
    id: 6,
    src: "/images/hero/atlas-hero.png",
    alt: "Atlas Club — catering stations and buffet setup at a grand celebration",
    category: "Celebrations",
    span: "normal",
  },
];

// ─── Testimonials (Placeholder — do not fabricate reviews) ───────────────────

export type Testimonial = {
  id: number;
  name: string;
  event: string;
  quote: string;
  rating: number;
  isPlaceholder: boolean;
};

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "— Your Name Here",
    event: "Wedding Celebration",
    quote:
      "Share your Atlas Club experience. Verified reviews from our valued guests will be featured here.",
    rating: 5,
    isPlaceholder: true,
  },
  {
    id: 2,
    name: "— Your Name Here",
    event: "Reception Event",
    quote:
      "We welcome your feedback. Genuine testimonials from celebrations hosted at Atlas Club will appear in this section.",
    rating: 5,
    isPlaceholder: true,
  },
  {
    id: 3,
    name: "— Your Name Here",
    event: "Corporate Event",
    quote:
      "Your experience matters to us. Verified guest reviews will be showcased here to help future families plan their special occasions.",
    rating: 5,
    isPlaceholder: true,
  },
];

// ─── Event Types (for enquiry form) ──────────────────────────────────────────

export const eventTypes = [
  "Wedding",
  "Reception",
  "Engagement Ceremony",
  "Birthday Celebration",
  "Anniversary",
  "Corporate Event",
  "Social Gathering",
  "Other",
];
