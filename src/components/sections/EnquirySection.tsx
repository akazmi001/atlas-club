"use client";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
// import { useState, FormEvent } from "react";
import { MessageCircle, Send, CheckCircle, AlertCircle } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import GoldDivider from "@/components/ui/GoldDivider";
import Button from "@/components/ui/Button";
import { eventTypes } from "@/lib/data";
import { getWhatsAppUrl } from "@/lib/config";


type FormData = {
  name: string;
  mobile: string;
  email: string;
  eventType: string;
  eventDate: string;
  guestCount: string;
  requirements: string;
};

type FormStatus = "idle" | "submitting" | "success" | "error";

const initialForm: FormData = {
  name: "",
  mobile: "",
  email: "",
  eventType: "",
  eventDate: "",
  guestCount: "",
  requirements: "",
};

export default function EnquirySection() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [today, setToday] = useState("");

useEffect(() => {
  const date = new Date();
  const localDate = [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");

  setToday(localDate);
}, []);

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!form.name.trim()) newErrors.name = "Please enter your name";
    if (!form.mobile.trim()) newErrors.mobile = "Please enter your mobile number";
    else if (!/^[6-9]\d{9}$/.test(form.mobile.replace(/\s/g, "")))
      newErrors.mobile = "Please enter a valid 10-digit Indian mobile number";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Please enter a valid email address";
    if (!form.eventType) newErrors.eventType = "Please select an event type";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");

    // Simulate submission — replace with actual form handler (e.g., Formspree, EmailJS)
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setStatus("success");
    setForm(initialForm);
  };

  const buildWhatsAppMessage = () => {
    const lines = [
      `Hello! I'd like to enquire about booking Atlas Club.`,
      ``,
      `Name: ${form.name || "[Not provided]"}`,
      `Mobile: ${form.mobile || "[Not provided]"}`,
      form.email ? `Email: ${form.email}` : "",
      `Event Type: ${form.eventType || "[Not selected]"}`,
      form.eventDate ? `Preferred Date: ${form.eventDate}` : "",
      form.guestCount ? `Approx. Guests: ${form.guestCount}` : "",
      form.requirements ? `\nAdditional Requirements:\n${form.requirements}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    return lines;
  };

  const whatsappUrl = getWhatsAppUrl(buildWhatsAppMessage());

  const inputClass = `atlas-input w-full px-4 py-3 font-sans text-sm rounded-none transition-colors duration-200 ${
    "border"
  }`;

  return (
    <section
      id="contact"
      className="bg-[var(--color-bg-primary)] py-20 lg:py-28"
      aria-label="Enquiry form"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">

          {/* Left — intro text */}
          <div className="lg:col-span-2 flex flex-col justify-center">
            <AnimatedSection direction="left">
              <SectionLabel>Get in Touch</SectionLabel>
              <GoldDivider className="mb-8" />
              <h2 className="font-serif text-4xl sm:text-5xl text-[var(--color-ivory)] leading-tight mb-6">
                Let&apos;s Make Your Celebration Extraordinary.
              </h2>
              <p className="font-sans text-sm text-[var(--color-muted)] leading-relaxed mb-8">
                Share the details of your celebration with us, and our team will
                be in touch to begin crafting an experience tailored exclusively
                for you.
              </p>

              {/* Contact placeholders */}
              <div className="space-y-4 border border-[var(--color-border)] p-6 bg-[var(--color-bg-secondary)]">
                <p className="font-sans text-xs tracking-widest uppercase text-[var(--color-gold)]">
                  Direct Contact
                </p>
                <GoldDivider />
                <div className="font-sans text-sm text-[var(--color-muted)] space-y-2">
                  <p>📍 Bijli Bamba Bypass, Meerut, UP 250002</p>
                  <p className="opacity-50 italic text-xs">
                    Phone number will be listed here once confirmed.
                  </p>
                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[var(--color-gold)] hover:text-[var(--color-gold-warm)] transition-colors mt-2"
                      id="sidebar-whatsapp-link"
                    >
                      <MessageCircle size={14} />
                      WhatsApp Us
                    </a>
                  )}
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Right — Form */}
          <div className="lg:col-span-3">
            <AnimatedSection direction="right" delay={0.1}>
              {status === "success" ? (
                <div className="border border-[var(--color-gold)] bg-[var(--color-bg-secondary)] p-12 text-center space-y-5">
                  <CheckCircle size={48} className="text-[var(--color-gold)] mx-auto" />
                  <h3 className="font-serif text-3xl text-[var(--color-ivory)]">
                    Enquiry Received
                  </h3>
                  <p className="font-sans text-sm text-[var(--color-muted)] leading-relaxed max-w-sm mx-auto">
                    Thank you for reaching out. Our team will review your enquiry and be in touch with you shortly.
                  </p>
                  <Button
                    onClick={() => setStatus("idle")}
                    variant="outline"
                    id="enquiry-submit-another"
                  >
                    Submit Another Enquiry
                  </Button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  aria-label="Event enquiry form"
                  noValidate
                >
                  {/* Row 1 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block font-sans text-xs tracking-widest uppercase text-[var(--color-muted)] mb-2">
                        Full Name <span className="text-[var(--color-gold)]" aria-label="required">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className={inputClass}
                        autoComplete="name"
                        aria-required="true"
                        aria-describedby={errors.name ? "name-error" : undefined}
                      />
                      {errors.name && (
                        <p id="name-error" className="font-sans text-xs text-red-400 mt-1.5" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="mobile" className="block font-sans text-xs tracking-widest uppercase text-[var(--color-muted)] mb-2">
                        Mobile Number <span className="text-[var(--color-gold)]" aria-label="required">*</span>
                      </label>
                      <input
                        id="mobile"
                        name="mobile"
                        type="tel"
                        value={form.mobile}
                        onChange={handleChange}
                        placeholder="10-digit mobile number"
                        className={inputClass}
                        autoComplete="tel"
                        aria-required="true"
                        aria-describedby={errors.mobile ? "mobile-error" : undefined}
                      />
                      {errors.mobile && (
                        <p id="mobile-error" className="font-sans text-xs text-red-400 mt-1.5" role="alert">
                          {errors.mobile}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 2 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="email" className="block font-sans text-xs tracking-widest uppercase text-[var(--color-muted)] mb-2">
                        Email Address <span className="text-[var(--color-muted)] text-[0.65rem] normal-case tracking-normal">(optional)</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className={inputClass}
                        autoComplete="email"
                        aria-describedby={errors.email ? "email-error" : undefined}
                      />
                      {errors.email && (
                        <p id="email-error" className="font-sans text-xs text-red-400 mt-1.5" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="eventType" className="block font-sans text-xs tracking-widest uppercase text-[var(--color-muted)] mb-2">
                        Event Type <span className="text-[var(--color-gold)]" aria-label="required">*</span>
                      </label>
                      <select
                        id="eventType"
                        name="eventType"
                        value={form.eventType}
                        onChange={handleChange}
                        className={`${inputClass} cursor-pointer`}
                        aria-required="true"
                        aria-describedby={errors.eventType ? "eventType-error" : undefined}
                      >
                        <option value="">Select event type</option>
                        {eventTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      {errors.eventType && (
                        <p id="eventType-error" className="font-sans text-xs text-red-400 mt-1.5" role="alert">
                          {errors.eventType}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 3 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="eventDate" className="block font-sans text-xs tracking-widest uppercase text-[var(--color-muted)] mb-2">
                        Preferred Event Date
                      </label>
                      <input
                        id="eventDate"
                        name="eventDate"
                        type="date"
                        value={form.eventDate}
                        onChange={handleChange}
                        className={`${inputClass} [color-scheme:dark]`}
                        min={today || undefined}
                      />
                    </div>

                    <div>
                      <label htmlFor="guestCount" className="block font-sans text-xs tracking-widest uppercase text-[var(--color-muted)] mb-2">
                        Approximate Guests
                      </label>
                      <input
                        id="guestCount"
                        name="guestCount"
                        type="text"
                        value={form.guestCount}
                        onChange={handleChange}
                        placeholder="e.g. 200–300"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* Requirements */}
                  <div>
                    <label htmlFor="requirements" className="block font-sans text-xs tracking-widest uppercase text-[var(--color-muted)] mb-2">
                      Additional Requirements
                    </label>
                    <textarea
                      id="requirements"
                      name="requirements"
                      rows={4}
                      value={form.requirements}
                      onChange={handleChange}
                      placeholder="Tell us about your vision, specific requirements, or any questions you have..."
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {/* Error state */}
                  {status === "error" && (
                    <div className="flex items-center gap-3 p-4 border border-red-400/30 bg-red-400/5 text-red-400" role="alert">
                      <AlertCircle size={16} />
                      <p className="font-sans text-sm">
                        There was an issue submitting your enquiry. Please try again or contact us via WhatsApp.
                      </p>
                    </div>
                  )}

                  {/* Submit buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 pt-2">
                    <Button
                      type="submit"
                      variant="primary"
                      disabled={status === "submitting"}
                      className="flex-1 justify-center gap-2"
                      id="enquiry-submit-btn"
                    >
                      <Send size={13} aria-hidden="true" />
                      {status === "submitting" ? "Submitting..." : "Submit Enquiry"}
                    </Button>

                    {whatsappUrl ? (
                      <Button
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="outline"
                        className="flex-1 justify-center gap-2"
                        id="enquiry-whatsapp-btn"
                      >
                        <MessageCircle size={13} aria-hidden="true" />
                        WhatsApp Enquiry
                      </Button>
                    ) : (
                      <div
                        className="flex-1 flex items-center justify-center gap-2 border border-[var(--color-border)] px-6 py-3.5 text-xs tracking-widest uppercase text-[var(--color-muted)] opacity-40 cursor-not-allowed"
                        aria-label="WhatsApp enquiry (number not yet configured)"
                        title="WhatsApp number not yet configured — update src/lib/config.ts"
                      >
                        <MessageCircle size={13} aria-hidden="true" />
                        WhatsApp Enquiry
                      </div>
                    )}
                  </div>

                  <p className="font-sans text-xs text-[var(--color-muted)] opacity-40 leading-relaxed">
                    Fields marked with <span className="text-[var(--color-gold)]">*</span> are required. Your information will be used solely to respond to your enquiry.
                  </p>
                </form>
              )}
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
