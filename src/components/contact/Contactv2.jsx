'use client';

import * as React from 'react';
import DottedMap from 'dotted-map';
import { motion } from 'motion/react';

import {
  IconArrowLeft,
  IconArrowUpRight,
  IconCalendarEvent,
  IconMapPin,
} from '@tabler/icons-react';

// --------------------------------------
// OFFICE LOCATIONS
// --------------------------------------

const OFFICES = [
  {
    type: 'Main Delivery Center',
    place: 'Maharashtra, India',
    address: 'Office No. 302, Success Square, Pandhari Nagar, Kharadi, Pune 411014',
    lat: 18.5204,
    lng: 73.8567,
  },
  {
    type: 'Delivery Center',
    place: 'Gujarat, India',
    address: '3rd Floor, Atlantis Heights Building, Near Genda Circle, Vadiwadi, Vadodara 390007',
    lat: 22.3072,
    lng: 73.1812,
  },
  {
    type: 'Delivery Center',
    place: 'Metro Manila, Philippines',
    address: 'The Nexus Center, 1027 Metropolitan Ave, Makati, Metro Manila 1203',
    lat: 14.5547,
    lng: 121.0244,
  },
  {
    type: 'Sales Office',
    place: 'New York, USA',
    address: '561 7th Ave, 4th floor, New York 10018',
    lat: 40.7128,
    lng: -74.006,
  },
  {
    type: 'Sales Office',
    place: 'London, UK',
    address: 'Level 3, Counting House, 53 Tooley St, London, SE1 2QN',
    lat: 51.5072,
    lng: -0.1276,
  },
];

const INPUT_CLASS =
  'h-12 w-full rounded-xl border border-border bg-background px-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/60 hover:border-foreground/30 focus:border-primary focus:ring-4 focus:ring-primary/10';

const LABEL_CLASS = 'mb-2 block text-sm font-medium text-foreground';

// --------------------------------------
// TYPES
// --------------------------------------

// --------------------------------------
// COMPONENT
// --------------------------------------

export function Contactv2({ bookingUrl, onSubmit }) {
  const [isFlipped, setIsFlipped] = React.useState(false);

  // Generate dotted world map with actual office locations.
  const mapSvg = React.useMemo(() => {
    const map = new DottedMap({
      height: 85,
      grid: 'vertical',
      projection: {
        name: 'robinson',
      },
    });

    OFFICES.forEach((office) => {
      map.addPin({
        lat: office.lat,
        lng: office.lng,
        svgOptions: {
          color: '#c92d6a',
          radius: 0.9,
        },
      });
    });

    return map.getSVG({
      radius: 0.28,
      color: '#d2d2d8',
      shape: 'circle',
      backgroundColor: 'transparent',
    });
  }, []);

  // Form submission
  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    onSubmit?.(formData);
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-muted/40 py-16 sm:py-20 lg:py-24">
      <div className="content-container">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          {/* =====================================
              LEFT SIDE - WORLD MAP
          ===================================== */}

          <div className="flex h-full flex-col justify-center">
            {/* Heading */}
            <div className="mb-5">
              <span className="mb-4 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                <span className="size-2 rounded-full bg-primary" />
                Global presence
              </span>

              <h2 className="text-4xl font-medium tracking-tight text-foreground sm:text-5xl xl:text-6xl">
                Where we work
              </h2>

              <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
                We operate globally, with delivery centers and sales offices across India, the
                Philippines, the United States, and the United Kingdom.
              </p>
            </div>

            {/* Dotted Map */}
            <div className="relative mt-5 w-full">
              <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-transparent via-transparent to-muted/30" />

              <div
                className="relative mx-auto aspect-[1.65/1] w-full [&>svg]:h-full [&>svg]:w-full"
                role="img"
                aria-label="World map showing five company office locations"
                dangerouslySetInnerHTML={{
                  __html: mapSvg,
                }}
              />

              {/* Map Legend */}
              <div className="absolute right-2 bottom-1 z-20 flex items-center gap-2 rounded-full border border-border/70 bg-card/90 px-3 py-2 backdrop-blur-sm">
                <span className="relative flex size-2.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/40" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-primary" />
                </span>

                <span className="text-xs font-medium text-muted-foreground">Our locations</span>
              </div>
            </div>

            {/* =====================================
                OFFICE DETAILS
            ===================================== */}

            <div className="mt-8 grid grid-cols-1 gap-x-7 gap-y-7 sm:grid-cols-2">
              {OFFICES.map((office, index) => (
                <div key={office.place} className="min-w-0 border-t border-border pt-4">
                  <div className="mb-3 flex items-center gap-2">
                    <IconMapPin size={16} stroke={1.7} className="shrink-0 text-primary" />

                    <span className="text-[10px] font-semibold tracking-[0.13em] text-muted-foreground uppercase">
                      {office.type}
                    </span>
                  </div>

                  <h3 className="text-base leading-snug font-medium text-foreground sm:text-lg">
                    {office.place}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {office.address}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* =====================================
              RIGHT SIDE - FLIP CONTACT CARD
          ===================================== */}

          <div className="relative [perspective:1800px]">
            <motion.div
              className="relative w-full"
              animate={{
                rotateY: isFlipped ? 180 : 0,
              }}
              transition={{
                duration: 0.75,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                transformStyle: 'preserve-3d',
              }}
            >
              {/* =====================================
                  FRONT - CONTACT FORM
              ===================================== */}

              <div
                className="relative rounded-[2rem] border border-border/70 bg-card p-6 shadow-xl shadow-foreground/[0.04] sm:p-8 lg:p-9"
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                }}
              >
                {/* Form Header */}
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                      Let's talk
                    </h3>

                    <p className="mt-2 text-sm text-muted-foreground">
                      Tell us a little about your project.
                    </p>
                  </div>

                  {/* TEMPORARY BUTTON */}
                  <button
                    type="button"
                    onClick={() => setIsFlipped(true)}
                    className="inline-flex shrink-0 items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-3 text-xs font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground sm:px-5 sm:text-sm"
                  >
                    <IconCalendarEvent size={17} />
                    Book a call
                    <IconArrowUpRight size={16} />
                  </button>
                </div>

                {/* Contact Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* First + Last Name */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="firstName" className={LABEL_CLASS}>
                        First Name
                        <span className="text-primary">*</span>
                      </label>

                      <input
                        id="firstName"
                        name="firstName"
                        type="text"
                        required
                        placeholder="Enter here"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label htmlFor="lastName" className={LABEL_CLASS}>
                        Last Name
                        <span className="text-primary">*</span>
                      </label>

                      <input
                        id="lastName"
                        name="lastName"
                        type="text"
                        required
                        placeholder="Enter here"
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className={LABEL_CLASS}>
                      Work Email
                      <span className="text-primary">*</span>
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="Enter here"
                      className={INPUT_CLASS}
                    />
                  </div>

                  {/* Company */}
                  <div>
                    <label htmlFor="company" className={LABEL_CLASS}>
                      Company Name
                      <span className="text-primary">*</span>
                    </label>

                    <input
                      id="company"
                      name="company"
                      type="text"
                      required
                      placeholder="Enter here"
                      className={INPUT_CLASS}
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className={LABEL_CLASS}>
                      Phone Number
                    </label>

                    <div className="flex h-12 overflow-hidden rounded-xl border border-border bg-background transition focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10">
                      <select
                        name="countryCode"
                        aria-label="Country calling code"
                        defaultValue="+91"
                        className="w-[112px] shrink-0 cursor-pointer border-r border-border bg-transparent px-3 text-sm text-foreground outline-none"
                      >
                        <option value="+1">🇺🇸 +1</option>
                        <option value="+44">🇬🇧 +44</option>
                        <option value="+49">🇩🇪 +49</option>
                        <option value="+63">🇵🇭 +63</option>
                        <option value="+91">🇮🇳 +91</option>
                      </select>

                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="Enter phone number"
                        className="h-full min-w-0 flex-1 bg-transparent px-4 text-sm text-foreground outline-none placeholder:text-muted-foreground/60"
                      />
                    </div>
                  </div>

                  {/* Industry */}
                  <div>
                    <label htmlFor="industry" className={LABEL_CLASS}>
                      Industry
                    </label>

                    <select
                      id="industry"
                      name="industry"
                      defaultValue=""
                      className={`${INPUT_CLASS} cursor-pointer`}
                    >
                      <option value="" disabled>
                        Select your industry
                      </option>

                      <option value="technology">Technology</option>

                      <option value="media">Media & Entertainment</option>

                      <option value="retail">Retail & Consumer Goods</option>

                      <option value="healthcare">Healthcare</option>

                      <option value="finance">Financial Services</option>

                      <option value="education">Education</option>

                      <option value="other">Other</option>
                    </select>
                  </div>

                  {/* Additional Context */}
                  <div>
                    <label htmlFor="additionalContext" className={LABEL_CLASS}>
                      Additional Context
                    </label>

                    <textarea
                      id="additionalContext"
                      name="additionalContext"
                      rows={3}
                      placeholder="Describe your use case so we can connect you with the right person."
                      className="w-full resize-y rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground transition outline-none placeholder:text-muted-foreground/60 hover:border-foreground/30 focus:border-primary focus:ring-4 focus:ring-primary/10"
                    />
                  </div>

                  {/* Video Library Size */}
                  <div>
                    <label htmlFor="librarySize" className={LABEL_CLASS}>
                      Estimated Video Library Size
                    </label>

                    <input
                      id="librarySize"
                      name="librarySize"
                      type="text"
                      placeholder="e.g. 100–500 hours"
                      className={INPUT_CLASS}
                    />
                  </div>

                  {/* Privacy */}
                  <div className="pt-1">
                    <p className="text-[11px] leading-relaxed text-muted-foreground">
                      By submitting this form, you agree that our team may contact you regarding
                      your enquiry.
                    </p>
                  </div>

                  {/* Submit Button */}
                  <div className="flex justify-end pt-2">
                    {/* TEMPORARY BUTTON */}
                    <button
                      type="submit"
                      className="inline-flex min-w-32 items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90 focus-visible:ring-4 focus-visible:ring-primary/20 focus-visible:outline-none"
                    >
                      Submit
                      <IconArrowUpRight size={18} />
                    </button>
                  </div>
                </form>
              </div>

              {/* =====================================
                  BACK - CALENDLY BOOKING WINDOW
              ===================================== */}

              <div
                className="absolute inset-0 flex flex-col overflow-y-auto rounded-[2rem] border border-border/70 bg-card p-5 shadow-xl shadow-foreground/[0.04] sm:p-7 lg:p-8"
                style={{
                  transform: 'rotateY(180deg)',
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                }}
              >
                {/* Calendly Header */}
                <div className="mb-5 flex shrink-0 items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setIsFlipped(false)}
                    className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-primary"
                  >
                    <IconArrowLeft size={18} />
                    Back to contact form
                  </button>

                  <span className="inline-flex items-center gap-2 rounded-full bg-primary/5 px-3 py-2 text-xs font-semibold text-primary">
                    <span className="size-2 rounded-full bg-primary" />
                    Book a meeting
                  </span>
                </div>

                {/* Calendly Heading */}
                <div className="mb-5 shrink-0">
                  <h3 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    Schedule a call
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Choose a convenient date and time. We look forward to connecting with you.
                  </p>
                </div>

                {/* Calendly Embed */}
                <div className="min-h-[680px] w-full flex-1 overflow-hidden rounded-xl border border-border bg-background">
                  {bookingUrl ? (
                    <iframe
                      src={bookingUrl}
                      title="Schedule a meeting with our team"
                      className="h-[700px] min-h-[680px] w-full border-0"
                      loading="lazy"
                      allowFullScreen
                    />
                  ) : (
                    <div className="flex min-h-[680px] flex-col items-center justify-center px-5 text-center">
                      <div className="mb-5 flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <IconCalendarEvent size={30} />
                      </div>

                      <h4 className="text-xl font-semibold text-foreground">
                        Calendly is not configured
                      </h4>

                      <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                        Add your Calendly scheduling link using the bookingUrl prop to display your
                        live calendar here.
                      </p>

                      <button
                        type="button"
                        onClick={() => setIsFlipped(false)}
                        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
                      >
                        <IconArrowLeft size={17} />
                        Back to contact form
                      </button>
                    </div>
                  )}
                </div>

                <p className="mt-4 shrink-0 text-center text-xs text-muted-foreground">
                  Scheduling powered by Calendly.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contactv2;
