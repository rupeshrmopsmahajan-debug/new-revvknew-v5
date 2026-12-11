// // // 'use client';

// // // import React, { useEffect, useMemo, useState } from 'react';
// // // import DottedMap from 'dotted-map';
// // // import { motion } from 'motion/react';
// // // import { InlineWidget } from 'react-calendly';
// // // import {
// // //   IconCalendarEvent,
// // //   IconArrowLeft,
// // //   IconChevronDown,
// // //   IconMapPin,
// // //   IconSend,
// // //   IconCheck,
// // // } from '@tabler/icons-react';

// // // const CALENDLY_URL = 'https://calendly.com/revvknew/new-meeting-1';

// // // const LOCATIONS = [
// // //   {
// // //     id: 'sf',
// // //     city: 'San Francisco, USA',
// // //     address: '535 Mission St, San Francisco, CA 94105',
// // //     lat: 37.7749,
// // //     lng: -122.4194,
// // //   },
// // //   {
// // //     id: 'london',
// // //     city: 'London, UK',
// // //     address: '22 Bishopsgate, London EC2N 4BQ, UK',
// // //     lat: 51.5074,
// // //     lng: -0.1278,
// // //   },
// // //   {
// // //     id: 'chennai',
// // //     city: 'Chennai, India',
// // //     address: 'VBC Solitaire, 47/49 Bazullah Rd, TNagar, Chennai, TN 600017',
// // //     lat: 13.0827,
// // //     lng: 80.2707,
// // //   },
// // //   {
// // //     id: 'tokyo',
// // //     city: 'Tokyo, Japan',
// // //     address: '1-1-2 Otemachi, Chiyoda-ku, Tokyo 100-0004',
// // //     lat: 35.6762,
// // //     lng: 139.6503,
// // //   },
// // //   {
// // //     id: 'sydney',
// // //     city: 'Sydney, Australia',
// // //     address: '200 George St, Sydney NSW 2000, Australia',
// // //     lat: -33.8688,
// // //     lng: 151.2093,
// // //   },
// // // ];

// // // const COUNTRY_CODES = [
// // //   { flag: '🇮🇩', code: '+62', label: 'ID' },
// // //   { flag: '🇺🇸', code: '+1', label: 'US' },
// // //   { flag: '🇮🇳', code: '+91', label: 'IN' },
// // //   { flag: '🇬🇧', code: '+44', label: 'UK' },
// // //   { flag: '🇯🇵', code: '+81', label: 'JP' },
// // //   { flag: '🇦🇺', code: '+61', label: 'AU' },
// // // ];

// // // // Temporary Button matching your theme system
// // // function TempButton({ children, variant = 'primary', className = '', ...props }) {
// // //   const base =
// // //     'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-all duration-200 cursor-pointer disabled:opacity-50';
// // //   const styles =
// // //     variant === 'primary'
// // //       ? 'bg-primary text-primary-foreground hover:opacity-90 shadow-sm'
// // //       : variant === 'secondary'
// // //         ? 'bg-secondary text-secondary-foreground hover:opacity-90 shadow-sm'
// // //         : 'border border-border bg-background text-foreground hover:bg-muted';

// // //   return (
// // //     <button className={`${base} ${styles} ${className}`} {...props}>
// // //       {children}
// // //     </button>
// // //   );
// // // }

// // // export function Contact() {
// // //   const [isFlipped, setIsFlipped] = useState(false);
// // //   const [hasOpenedCalendly, setHasOpenedCalendly] = useState(false);
// // //   const [activePin, setActivePin] = useState(LOCATIONS[0].id);
// // //   const [isDark, setIsDark] = useState(false);

// // //   // Sync Calendly pageSettings with your global .dark class
// // //   useEffect(() => {
// // //     const root = document.documentElement;
// // //     const syncTheme = () => setIsDark(root.classList.contains('dark'));
// // //     syncTheme();

// // //     const observer = new MutationObserver(syncTheme);
// // //     observer.observe(root, { attributes: true, attributeFilter: ['class'] });
// // //     return () => observer.disconnect();
// // //   }, []);

// // //   // Contact Form State (also used to prefill Calendly if user filled anything out)
// // //   const [formData, setFormData] = useState({
// // //     firstName: '',
// // //     lastName: '',
// // //     workEmail: '',
// // //     companyName: '',
// // //     countryCode: '+62',
// // //     phone: '',
// // //     industry: '',
// // //     context: '',
// // //     librarySize: '',
// // //   });

// // //   // Generate Dotted Map SVG & Pin Coordinates
// // //   const { svgMap, pins } = useMemo(() => {
// // //     const map = new DottedMap({ height: 55, grid: 'diagonal' });

// // //     LOCATIONS.forEach((loc) => {
// // //       map.addPin({
// // //         lat: loc.lat,
// // //         lng: loc.lng,
// // //         svgOptions: { color: 'transparent', radius: 0.1 },
// // //       });
// // //     });

// // //     const svg = map.getSVG({
// // //       radius: 0.24,
// // //       color: '#9ca3af',
// // //       shape: 'circle',
// // //       backgroundColor: 'transparent',
// // //     });

// // //     const viewBoxMatch = svg.match(/viewBox="0 0 (\d+) (\d+)"/);
// // //     const width = viewBoxMatch ? Number(viewBoxMatch[1]) : 110;
// // //     const height = viewBoxMatch ? Number(viewBoxMatch[2]) : 55;

// // //     const calculatedPins = LOCATIONS.map((loc) => {
// // //       const point = map.getPin({ lat: loc.lat, lng: loc.lng });
// // //       return {
// // //         ...loc,
// // //         leftPct: (point.x / width) * 100,
// // //         topPct: (point.y / height) * 100,
// // //       };
// // //     });

// // //     return { svgMap: svg, pins: calculatedPins };
// // //   }, []);

// // //   const handleOpenCalendly = () => {
// // //     setHasOpenedCalendly(true);
// // //     setIsFlipped(true);
// // //   };

// // //   const handleFormSubmit = (e) => {
// // //     e.preventDefault();
// // //     console.log('Form submitted:', formData);
// // //   };

// // //   // Match Calendly colors to your CSS variables (--card, --foreground, --primary)
// // //   const calendlyPageSettings = useMemo(
// // //     () => ({
// // //       backgroundColor: isDark ? '18191b' : 'fdfdfd',
// // //       textColor: isDark ? 'f0f0f0' : '000000',
// // //       primaryColor: 'c92d6a',
// // //       hideEventTypeDetails: false,
// // //       hideLandingPageDetails: false,
// // //     }),
// // //     [isDark],
// // //   );

// // //   const calendlyPrefill = useMemo(
// // //     () => ({
// // //       name: `${formData.firstName} ${formData.lastName}`.trim(),
// // //       email: formData.workEmail,
// // //       customAnswers: {
// // //         a1: formData.companyName,
// // //         a2: formData.context,
// // //       },
// // //     }),
// // //     [
// // //       formData.firstName,
// // //       formData.lastName,
// // //       formData.workEmail,
// // //       formData.companyName,
// // //       formData.context,
// // //     ],
// // //   );

// // //   const inputClass =
// // //     'w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition';

// // //   return (
// // //     <section className="section-padding relative overflow-hidden bg-background text-foreground">
// // //       {/* Subtle Ambient Theme Glow */}
// // //       <div
// // //         aria-hidden="true"
// // //         className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-primary/10 blur-3xl"
// // //       />
// // //       <div
// // //         aria-hidden="true"
// // //         className="pointer-events-none absolute right-1/3 bottom-0 h-80 w-80 rounded-full bg-accent/40 blur-3xl"
// // //       />

// // //       <div className="content-container relative z-10">
// // //         <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
// // //           {/* LEFT SIDE: Heading + Dotted World Map + 5 Country Addresses */}
// // //           <div className="flex flex-col justify-between space-y-8 lg:col-span-6 lg:pt-4">
// // //             <div className="space-y-4">
// // //               <span className="section-eyebrow">Global Presence</span>
// // //               <h1 className="section-title text-4xl sm:text-5xl">Seeing is believing.</h1>
// // //               <p className="section-lead max-w-lg">
// // //                 We&apos;d love to show you a demo in action. Get specific use cases, personalized
// // //                 pricing, and answers to all your questions.
// // //               </p>
// // //             </div>

// // //             {/* Dotted Map with Glowing Interactive Pins */}
// // //             <div className="relative w-full rounded-2xl border border-border/60 bg-card/50 p-4 shadow-xs backdrop-blur-xs">
// // //               <div className="relative aspect-[2/1] w-full select-none">
// // //                 <img
// // //                   src={`data:image/svg+xml;utf8,${encodeURIComponent(svgMap)}`}
// // //                   alt="Global office locations map"
// // //                   className="h-full w-full object-contain opacity-75 dark:opacity-55"
// // //                 />

// // //                 {pins.map((pin) => {
// // //                   const isActive = activePin === pin.id;
// // //                   return (
// // //                     <button
// // //                       key={pin.id}
// // //                       type="button"
// // //                       onClick={() => setActivePin(pin.id)}
// // //                       onMouseEnter={() => setActivePin(pin.id)}
// // //                       style={{
// // //                         left: `${pin.leftPct}%`,
// // //                         top: `${pin.topPct}%`,
// // //                       }}
// // //                       aria-label={pin.city}
// // //                       className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer p-1.5 focus:outline-none"
// // //                     >
// // //                       <span
// // //                         className={`absolute inset-0 rounded-full bg-primary/30 transition-transform duration-300 ${
// // //                           isActive ? 'scale-125 animate-ping' : 'scale-90 group-hover:scale-110'
// // //                         }`}
// // //                       />
// // //                       <span
// // //                         className={`relative flex h-4 w-4 items-center justify-center rounded-full transition-all ${
// // //                           isActive ? 'bg-primary/30 ring-4 ring-primary/20' : 'bg-primary/20'
// // //                         }`}
// // //                       >
// // //                         <span className="h-2 w-2 rounded-full bg-primary" />
// // //                       </span>

// // //                       <span
// // //                         className={`pointer-events-none absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2 rounded-md border border-border bg-popover px-2 py-0.5 text-[11px] font-medium whitespace-nowrap text-popover-foreground shadow-sm transition-opacity ${
// // //                           isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
// // //                         }`}
// // //                       >
// // //                         {pin.city}
// // //                       </span>
// // //                     </button>
// // //                   );
// // //                 })}
// // //               </div>

// // //               {/* Bottom 5 Countries Info Grid */}
// // //               <div className="mt-6 grid grid-cols-1 divide-y divide-border border-t border-border pt-5 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-3">
// // //                 {LOCATIONS.map((loc) => {
// // //                   const isActive = activePin === loc.id;
// // //                   return (
// // //                     <div
// // //                       key={loc.id}
// // //                       onMouseEnter={() => setActivePin(loc.id)}
// // //                       onClick={() => setActivePin(loc.id)}
// // //                       className={`cursor-pointer rounded-xl p-3 text-center transition-colors ${
// // //                         isActive ? 'bg-accent/40' : 'hover:bg-muted/60'
// // //                       }`}
// // //                     >
// // //                       <div className="mb-1 flex items-center justify-center gap-1 text-xs font-semibold text-primary">
// // //                         <IconMapPin size={14} stroke={2} />
// // //                         <span>{loc.city}</span>
// // //                       </div>
// // //                       <p className="text-xs leading-relaxed text-muted-foreground">{loc.address}</p>
// // //                     </div>
// // //                   );
// // //                 })}
// // //               </div>
// // //             </div>
// // //           </div>

// // //           {/* RIGHT SIDE: 3D Flip Card (Front: Contact Form | Back: Live Calendly UI) */}
// // //           <div className="lg:col-span-6">
// // //             <div className="relative mx-auto w-full max-w-xl" style={{ perspective: '1400px' }}>
// // //               <motion.div
// // //                 animate={{ rotateY: isFlipped ? 180 : 0 }}
// // //                 transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
// // //                 style={{ transformStyle: 'preserve-3d' }}
// // //                 className="relative w-full"
// // //               >
// // //                 {/* ================= FRONT: CONTACT FORM ================= */}
// // //                 <div
// // //                   style={{ backfaceVisibility: 'hidden' }}
// // //                   className={`rounded-[var(--radius)] border border-border bg-card p-6 text-card-foreground shadow-xl sm:p-9 ${
// // //                     isFlipped ? 'pointer-events-none' : 'pointer-events-auto'
// // //                   }`}
// // //                 >
// // //                   <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
// // //                     <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
// // //                       Let&apos;s talk
// // //                     </h2>

// // //                     <TempButton
// // //                       type="button"
// // //                       variant="outline"
// // //                       onClick={handleOpenCalendly}
// // //                       className="border-primary/30 bg-accent/40 text-accent-foreground hover:bg-accent"
// // //                     >
// // //                       <IconCalendarEvent size={17} stroke={1.8} />
// // //                       <span>Book a call</span>
// // //                     </TempButton>
// // //                   </div>

// // //                   <form onSubmit={handleFormSubmit} className="space-y-4">
// // //                     {/* First Name & Last Name */}
// // //                     <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
// // //                       <div>
// // //                         <label className="mb-1.5 block text-xs font-medium text-foreground">
// // //                           First Name<span className="text-primary">*</span>
// // //                         </label>
// // //                         <input
// // //                           type="text"
// // //                           required
// // //                           placeholder="Enter here"
// // //                           value={formData.firstName}
// // //                           onChange={(e) =>
// // //                             setFormData({
// // //                               ...formData,
// // //                               firstName: e.target.value,
// // //                             })
// // //                           }
// // //                           className={inputClass}
// // //                         />
// // //                       </div>
// // //                       <div>
// // //                         <label className="mb-1.5 block text-xs font-medium text-foreground">
// // //                           Last Name<span className="text-primary">*</span>
// // //                         </label>
// // //                         <input
// // //                           type="text"
// // //                           required
// // //                           placeholder="Enter here"
// // //                           value={formData.lastName}
// // //                           onChange={(e) =>
// // //                             setFormData({
// // //                               ...formData,
// // //                               lastName: e.target.value,
// // //                             })
// // //                           }
// // //                           className={inputClass}
// // //                         />
// // //                       </div>
// // //                     </div>

// // //                     {/* Work Email */}
// // //                     <div>
// // //                       <label className="mb-1.5 block text-xs font-medium text-foreground">
// // //                         Work Email<span className="text-primary">*</span>
// // //                       </label>
// // //                       <input
// // //                         type="email"
// // //                         required
// // //                         placeholder="Enter here"
// // //                         value={formData.workEmail}
// // //                         onChange={(e) =>
// // //                           setFormData({
// // //                             ...formData,
// // //                             workEmail: e.target.value,
// // //                           })
// // //                         }
// // //                         className={inputClass}
// // //                       />
// // //                     </div>

// // //                     {/* Company Name */}
// // //                     <div>
// // //                       <label className="mb-1.5 block text-xs font-medium text-foreground">
// // //                         Company Name<span className="text-primary">*</span>
// // //                       </label>
// // //                       <input
// // //                         type="text"
// // //                         required
// // //                         placeholder="Enter here"
// // //                         value={formData.companyName}
// // //                         onChange={(e) =>
// // //                           setFormData({
// // //                             ...formData,
// // //                             companyName: e.target.value,
// // //                           })
// // //                         }
// // //                         className={inputClass}
// // //                       />
// // //                     </div>

// // //                     {/* Phone Number */}
// // //                     <div>
// // //                       <label className="mb-1.5 block text-xs font-medium text-foreground">
// // //                         Phone Number
// // //                       </label>
// // //                       <div className="flex overflow-hidden rounded-xl border border-border bg-background focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
// // //                         <div className="relative flex items-center border-r border-border bg-muted/40">
// // //                           <select
// // //                             aria-label="Country code"
// // //                             value={formData.countryCode}
// // //                             onChange={(e) =>
// // //                               setFormData({
// // //                                 ...formData,
// // //                                 countryCode: e.target.value,
// // //                               })
// // //                             }
// // //                             className="cursor-pointer appearance-none bg-transparent py-2.5 pr-7 pl-3 text-sm text-foreground focus:outline-none"
// // //                           >
// // //                             {COUNTRY_CODES.map((c) => (
// // //                               <option key={c.code} value={c.code}>
// // //                                 {c.flag} {c.code}
// // //                               </option>
// // //                             ))}
// // //                           </select>
// // //                           <IconChevronDown
// // //                             size={14}
// // //                             className="pointer-events-none absolute right-2 text-muted-foreground"
// // //                           />
// // //                         </div>
// // //                         <input
// // //                           type="tel"
// // //                           placeholder="812 3456 7890"
// // //                           value={formData.phone}
// // //                           onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
// // //                           className="w-full bg-transparent px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
// // //                         />
// // //                       </div>
// // //                     </div>

// // //                     {/* Industry */}
// // //                     <div>
// // //                       <label className="mb-1.5 block text-xs font-medium text-foreground">
// // //                         Industry
// // //                       </label>
// // //                       <div className="relative">
// // //                         <select
// // //                           value={formData.industry}
// // //                           onChange={(e) =>
// // //                             setFormData({
// // //                               ...formData,
// // //                               industry: e.target.value,
// // //                             })
// // //                           }
// // //                           className={`${inputClass} cursor-pointer appearance-none pr-9`}
// // //                         >
// // //                           <option value="">Select an industry</option>
// // //                           <option value="media">Media & Entertainment</option>
// // //                           <option value="saas">Software & Technology</option>
// // //                           <option value="ecommerce">Retail & E-Commerce</option>
// // //                           <option value="education">Education & EdTech</option>
// // //                           <option value="other">Other</option>
// // //                         </select>
// // //                         <IconChevronDown
// // //                           size={16}
// // //                           className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground"
// // //                         />
// // //                       </div>
// // //                     </div>

// // //                     {/* Additional Context */}
// // //                     <div>
// // //                       <label className="mb-1.5 block text-xs font-medium text-foreground">
// // //                         Additional Context
// // //                       </label>
// // //                       <textarea
// // //                         rows={3}
// // //                         placeholder="Describe your use case so we can connect you with the right person."
// // //                         value={formData.context}
// // //                         onChange={(e) => setFormData({ ...formData, context: e.target.value })}
// // //                         className={`${inputClass} resize-none`}
// // //                       />
// // //                     </div>

// // //                     {/* Estimated Video Library Size */}
// // //                     <div>
// // //                       <label className="mb-1.5 block text-xs font-medium text-foreground">
// // //                         Estimated Video Library Size
// // //                       </label>
// // //                       <input
// // //                         type="text"
// // //                         placeholder="e.g. 500 hours or 10,000 videos"
// // //                         value={formData.librarySize}
// // //                         onChange={(e) =>
// // //                           setFormData({
// // //                             ...formData,
// // //                             librarySize: e.target.value,
// // //                           })
// // //                         }
// // //                         className={inputClass}
// // //                       />
// // //                     </div>

// // //                     {/* Privacy Policy Note */}
// // //                     <p className="pt-1 text-[11px] text-muted-foreground">
// // //                       By clicking the submit button, you agree to our{' '}
// // //                       <a
// // //                         href="#privacy"
// // //                         className="text-primary underline underline-offset-2 hover:opacity-80"
// // //                       >
// // //                         Privacy Policy
// // //                       </a>
// // //                       .
// // //                     </p>

// // //                     {/* Footer Row */}
// // //                     <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
// // //                       <div className="flex items-center gap-2.5 rounded-lg border border-border bg-muted/50 px-3 py-2 text-xs text-muted-foreground">
// // //                         <span className="flex h-5 w-5 items-center justify-center rounded bg-primary/15 text-primary">
// // //                           <IconCheck size={14} stroke={2.5} />
// // //                         </span>
// // //                         <span>Protected by reCAPTCHA</span>
// // //                       </div>

// // //                       <TempButton type="submit" variant="secondary">
// // //                         <span>Submit</span>
// // //                         <IconSend size={15} stroke={1.8} />
// // //                       </TempButton>
// // //                     </div>
// // //                   </form>
// // //                 </div>

// // //                 {/* ================= BACK: CALENDLY WIDGET ================= */}
// // //                 <div
// // //                   style={{
// // //                     backfaceVisibility: 'hidden',
// // //                     transform: 'rotateY(180deg)',
// // //                   }}
// // //                   className={`absolute inset-0 flex flex-col overflow-hidden rounded-[var(--radius)] border border-border bg-card text-card-foreground shadow-xl ${
// // //                     isFlipped ? 'pointer-events-auto' : 'pointer-events-none'
// // //                   }`}
// // //                 >
// // //                   {/* Top Bar to flip back */}
// // //                   <div className="flex items-center justify-between border-b border-border px-5 py-3.5 sm:px-7">
// // //                     <TempButton
// // //                       type="button"
// // //                       variant="outline"
// // //                       onClick={() => setIsFlipped(false)}
// // //                       className="px-3.5 py-1.5 text-xs"
// // //                     >
// // //                       <IconArrowLeft size={16} stroke={1.8} />
// // //                       <span>Back to form</span>
// // //                     </TempButton>

// // //                     <span className="text-xs font-medium text-muted-foreground">
// // //                       Schedule via Calendly
// // //                     </span>
// // //                   </div>

// // //                   {/* Live Calendly Embed */}
// // //                   <div className="relative flex-1 overflow-y-auto">
// // //                     {hasOpenedCalendly && (
// // //                       <InlineWidget
// // //                         key={isDark ? 'calendly-dark' : 'calendly-light'}
// // //                         url={CALENDLY_URL}
// // //                         prefill={calendlyPrefill}
// // //                         pageSettings={calendlyPageSettings}
// // //                         styles={{
// // //                           height: '100%',
// // //                           minHeight: '650px',
// // //                           width: '100%',
// // //                         }}
// // //                       />
// // //                     )}
// // //                   </div>
// // //                 </div>
// // //               </motion.div>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </section>
// // //   );
// // // }

// // // export default Contact;
// // "use client";

// // import * as React from "react";
// // import DottedMap from "dotted-map";
// // import { easeOut, motion } from "motion/react";
// // import {
// //   IconArrowLeft,
// //   IconCalendarEvent,
// //   IconCheck,
// //   IconChevronDown,
// //   IconClock,
// //   IconShieldCheck,
// //   IconVideo,
// // } from "@tabler/icons-react";

// // /* -------------------------------------------------------------------------- */
// // /*  TEMP BUTTON — swap this for your own button system:                       */
// // /*  import { Button } from "@/components/ui/button";                          */
// // /* -------------------------------------------------------------------------- */
// // function Button({
// //   variant = "primary",
// //   className = "",
// //   children,
// //   ...props
// // }) {
// //   const styles = {
// //     primary:
// //       "bg-foreground text-background hover:bg-foreground/85 border border-transparent",
// //     brand:
// //       "bg-primary text-primary-foreground hover:bg-primary/90 border border-transparent",
// //     outline:
// //       "bg-transparent text-foreground border-border hover:bg-muted border",
// //   };
// //   return (
// //     <button
// //       className={`inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]} ${className}`}
// //       {...props}
// //     >
// //       {children}
// //     </button>
// //   );
// // }

// // /* -------------------------------------------------------------------------- */
// // /*  Form primitives                                                           */
// // /* -------------------------------------------------------------------------- */
// // const fieldClass =
// //   "h-11 w-full rounded-lg border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-foreground/40 focus:ring-2 focus:ring-ring/15 focus:outline-none";

// // function Field({ label, required, children, className = "" }) {
// //   return (
// //     <label className={`flex flex-col gap-1.5 ${className}`}>
// //       <span className="text-sm font-medium text-foreground">
// //         {label}
// //         {required && <span className="text-destructive">*</span>}
// //       </span>
// //       {children}
// //     </label>
// //   );
// // }

// // function Select({ children, ...props }) {
// //   return (
// //     <div className="relative">
// //       <select
// //         className={`${fieldClass} cursor-pointer appearance-none pr-10`}
// //         {...props}
// //       >
// //         {children}
// //       </select>
// //       <IconChevronDown
// //         size={18}
// //         className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-foreground"
// //       />
// //     </div>
// //   );
// // }

// // const industries = [
// //   "Media & Entertainment",
// //   "Sports",
// //   "Advertising",
// //   "Education",
// //   "Security & Surveillance",
// //   "Retail & E-commerce",
// //   "Other",
// // ];

// // const dialCodes = [
// //   { code: "+91", label: "IN" },
// //   { code: "+1", label: "US" },
// //   { code: "+44", label: "UK" },
// //   { code: "+61", label: "AU" },
// //   { code: "+81", label: "JP" },
// //   { code: "+62", label: "ID" },
// // ];

// // /* -------------------------------------------------------------------------- */
// // /*  FRONT — contact form                                                      */
// // /* -------------------------------------------------------------------------- */
// // function FormFace({ onBook }) {
// //   const [sent, setSent] = React.useState(false);

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     // TODO: send FormData(e.currentTarget) to your API
// //     setSent(true);
// //   };

// //   return (
// //     <form onSubmit={handleSubmit} className="flex flex-col gap-5">
// //       <div className="flex flex-wrap items-center justify-between gap-3">
// //         <h2 className="text-3xl font-semibold tracking-tight text-foreground">
// //           Let&rsquo;s talk
// //         </h2>
// //         <Button type="button" variant="outline" onClick={onBook}>
// //           <IconCalendarEvent size={18} stroke={1.75} />
// //           Book a call
// //         </Button>
// //       </div>

// //       <div className="grid gap-5 sm:grid-cols-2">
// //         <Field label="First name" required>
// //           <input
// //             required
// //             name="firstName"
// //             placeholder="Enter here"
// //             className={fieldClass}
// //           />
// //         </Field>
// //         <Field label="Last name" required>
// //           <input
// //             required
// //             name="lastName"
// //             placeholder="Enter here"
// //             className={fieldClass}
// //           />
// //         </Field>
// //       </div>

// //       <Field label="Work email" required>
// //         <input
// //           required
// //           type="email"
// //           name="email"
// //           placeholder="Enter here"
// //           className={fieldClass}
// //         />
// //       </Field>

// //       <Field label="Company name" required>
// //         <input
// //           required
// //           name="company"
// //           placeholder="Enter here"
// //           className={fieldClass}
// //         />
// //       </Field>

// //       <Field label="Phone number">
// //         <div className="flex gap-2">
// //           <div className="w-28 shrink-0">
// //             <Select name="dialCode" defaultValue="+91" aria-label="Country code">
// //               {dialCodes.map((d) => (
// //                 <option key={d.label} value={d.code}>
// //                   {d.label} {d.code}
// //                 </option>
// //               ))}
// //             </Select>
// //           </div>
// //           <input
// //             type="tel"
// //             name="phone"
// //             placeholder="Phone number"
// //             className={fieldClass}
// //           />
// //         </div>
// //       </Field>

// //       <Field label="Industry">
// //         <Select name="industry" defaultValue="">
// //           <option value="" disabled>
// //             Select industry
// //           </option>
// //           {industries.map((i) => (
// //             <option key={i} value={i}>
// //               {i}
// //             </option>
// //           ))}
// //         </Select>
// //       </Field>

// //       <Field label="Additional context">
// //         <textarea
// //           name="context"
// //           rows={3}
// //           placeholder="Describe your use case so we can connect you with the right person."
// //           className={`${fieldClass} h-auto resize-y py-3 leading-snug`}
// //         />
// //       </Field>

// //       <Field label="Estimated video library size">
// //         <input
// //           name="librarySize"
// //           placeholder="e.g. 5,000 hours"
// //           className={fieldClass}
// //         />
// //       </Field>

// //       <p className="text-xs text-muted-foreground">
// //         By clicking the submit button, you agree to our{" "}
// //         <a href="/privacy" className="text-primary underline underline-offset-2">
// //           Privacy Policy
// //         </a>
// //         .
// //       </p>

// //       {/* Placeholder — replace with your real reCAPTCHA widget */}
// //       <div className="flex h-14 w-fit items-center gap-3 rounded-md border border-border bg-muted px-4 text-xs font-medium text-muted-foreground">
// //         <IconShieldCheck size={22} stroke={1.5} className="text-primary" />
// //         Protected by reCAPTCHA
// //       </div>

// //       <div className="flex items-center justify-end gap-4">
// //         {sent && (
// //           <span
// //             role="status"
// //             className="inline-flex items-center gap-1.5 text-sm text-muted-foreground"
// //           >
// //             <IconCheck size={16} className="text-chart-1" /> Thanks, we&rsquo;ll
// //             be in touch.
// //           </span>
// //         )}
// //         <Button type="submit">Submit</Button>
// //       </div>
// //     </form>
// //   );
// // }

// // /* -------------------------------------------------------------------------- */
// // /*  BACK — book a call                                                        */
// // /* -------------------------------------------------------------------------- */
// // const slots = ["10:00 AM", "11:30 AM", "1:00 PM", "3:30 PM", "5:00 PM"];

// // function nextWeekdays(count) {
// //   const out = [];
// //   const d = new Date();
// //   while (out.length < count) {
// //     d.setDate(d.getDate() + 1);
// //     if (d.getDay() !== 0 && d.getDay() !== 6) out.push(new Date(d));
// //   }
// //   return out;
// // }

// // function BookFace({ onBack }) {
// //   // computed on the client to avoid hydration mismatches
// //   const [days, setDays] = React.useState([]);
// //   const [day, setDay] = React.useState(0);
// //   const [slot, setSlot] = React.useState(null);
// //   const [booked, setBooked] = React.useState(false);

// //   React.useEffect(() => setDays(nextWeekdays(5)), []);

// //   const handleBook = (e) => {
// //     e.preventDefault();
// //     // TODO: send { date: days[day], slot, ...formData } to your API
// //     setBooked(true);
// //   };

// //   const chip = (active) =>
// //     `rounded-lg border px-3 py-2 text-sm font-medium transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${
// //       active
// //         ? "border-primary bg-accent text-accent-foreground"
// //         : "border-border bg-background text-foreground hover:bg-muted"
// //     }`;

// //   return (
// //     <form onSubmit={handleBook} className="flex h-full flex-col gap-5">
// //       <div className="flex flex-wrap items-center justify-between gap-3">
// //         <h2 className="text-3xl font-semibold tracking-tight text-foreground">
// //           Book a call
// //         </h2>
// //         <Button type="button" variant="outline" onClick={onBack}>
// //           <IconArrowLeft size={18} stroke={1.75} />
// //           Back to form
// //         </Button>
// //       </div>

// //       <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
// //         <span className="inline-flex items-center gap-1.5">
// //           <IconClock size={16} /> 30 minutes
// //         </span>
// //         <span className="inline-flex items-center gap-1.5">
// //           <IconVideo size={16} /> Video call
// //         </span>
// //       </div>

// //       <fieldset className="flex flex-col gap-2">
// //         <legend className="mb-2 text-sm font-medium">Pick a day</legend>
// //         <div className="flex flex-wrap gap-2">
// //           {days.map((d, i) => (
// //             <button
// //               type="button"
// //               key={d.toISOString()}
// //               onClick={() => setDay(i)}
// //               className={`${chip(day === i)} flex min-w-16 flex-col items-center`}
// //             >
// //               <span className="text-xs text-muted-foreground">
// //                 {d.toLocaleDateString("en", { weekday: "short" })}
// //               </span>
// //               <span>
// //                 {d.toLocaleDateString("en", { day: "numeric", month: "short" })}
// //               </span>
// //             </button>
// //           ))}
// //         </div>
// //       </fieldset>

// //       <fieldset className="flex flex-col gap-2">
// //         <legend className="mb-2 text-sm font-medium">Pick a time</legend>
// //         <div className="flex flex-wrap gap-2">
// //           {slots.map((s) => (
// //             <button
// //               type="button"
// //               key={s}
// //               onClick={() => setSlot(s)}
// //               className={chip(slot === s)}
// //             >
// //               {s}
// //             </button>
// //           ))}
// //         </div>
// //       </fieldset>

// //       <div className="grid gap-5 sm:grid-cols-2">
// //         <Field label="Name" required>
// //           <input required name="name" placeholder="Enter here" className={fieldClass} />
// //         </Field>
// //         <Field label="Work email" required>
// //           <input
// //             required
// //             type="email"
// //             name="email"
// //             placeholder="Enter here"
// //             className={fieldClass}
// //           />
// //         </Field>
// //       </div>

// //       <Field label="What should we cover?">
// //         <textarea
// //           name="agenda"
// //           rows={3}
// //           placeholder="Share anything that helps us prepare."
// //           className={`${fieldClass} h-auto resize-y py-3 leading-snug`}
// //         />
// //       </Field>

// //       <div className="mt-auto flex items-center justify-end gap-4 pt-2">
// //         {booked && (
// //           <span
// //             role="status"
// //             className="inline-flex items-center gap-1.5 text-sm text-muted-foreground"
// //           >
// //             <IconCheck size={16} className="text-chart-1" /> Call booked.
// //           </span>
// //         )}
// //         <Button type="submit" variant="brand" disabled={!slot}>
// //           Confirm booking
// //         </Button>
// //       </div>
// //     </form>
// //   );
// // }

// // /* -------------------------------------------------------------------------- */
// // /*  Flip card wrapper                                                         */
// // /* -------------------------------------------------------------------------- */
// // function FlipForm() {
// //   const [flipped, setFlipped] = React.useState(false);
// //   const frontRef = React.useRef(null);
// //   const backRef = React.useRef(null);

// //   // keep the hidden face out of the tab order / pointer events
// //   React.useEffect(() => {
// //     if (frontRef.current) frontRef.current.inert = flipped;
// //     if (backRef.current) backRef.current.inert = !flipped;
// //   }, [flipped]);

// //   const transition = { duration: 0.6, ease: easeOut };
// //   const face =
// //     "col-start-1 row-start-1 rounded-xl bg-card p-6 shadow-xl sm:p-10 [backface-visibility:hidden]";

// //   return (
// //     <div className="grid w-full [perspective:1600px]">
// //       <motion.div
// //         ref={frontRef}
// //         className={face}
// //         initial={false}
// //         animate={{ rotateY: flipped ? -180 : 0 }}
// //         transition={transition}
// //         style={{ transformStyle: "preserve-3d" }}
// //         aria-hidden={flipped}
// //       >
// //         <FormFace onBook={() => setFlipped(true)} />
// //       </motion.div>

// //       <motion.div
// //         ref={backRef}
// //         className={face}
// //         initial={false}
// //         animate={{ rotateY: flipped ? 0 : 180 }}
// //         transition={transition}
// //         style={{ transformStyle: "preserve-3d" }}
// //         aria-hidden={!flipped}
// //       >
// //         <BookFace onBack={() => setFlipped(false)} />
// //       </motion.div>
// //     </div>
// //   );
// // }

// // /* -------------------------------------------------------------------------- */
// // /*  Offices + dotted map                                                      */
// // /* -------------------------------------------------------------------------- */
// // const offices = [
// //   {
// //     country: "United States",
// //     lat: 37.7749,
// //     lng: -122.4194,
// //     lines: ["535 Mission St,", "San Francisco,", "CA 94105"],
// //   },
// //   {
// //     country: "United Kingdom",
// //     lat: 51.5072,
// //     lng: -0.1276,
// //     lines: ["22 Bishopsgate,", "London,", "EC2N 4BQ"],
// //   },
// //   {
// //     country: "India",
// //     lat: 13.0827,
// //     lng: 80.2707,
// //     lines: ["VBC Solitaire, 47/49", "Bazullah Rd, TNagar,", "Chennai, TN 600017"],
// //   },
// //   {
// //     country: "Japan",
// //     lat: 35.6762,
// //     lng: 139.6503,
// //     lines: ["1-9-2 Marunouchi,", "Chiyoda City,", "Tokyo 100-0005"],
// //   },
// //   {
// //     country: "Australia",
// //     lat: -33.8688,
// //     lng: 151.2093,
// //     lines: ["1 Martin Pl,", "Sydney,", "NSW 2000"],
// //   },
// // ];

// // function WorldMap() {
// //   const svg = React.useMemo(() => {
// //     const map = new DottedMap({ height: 60, grid: "diagonal" });

// //     offices.forEach(({ lat, lng }) => {
// //       // soft halo first, solid pin on top (hex values: SVG fill can't read CSS vars)
// //       map.addPin({
// //         lat,
// //         lng,
// //         svgOptions: { color: "rgba(201, 45, 106, 0.22)", radius: 1.1 },
// //       });
// //       map.addPin({
// //         lat,
// //         lng,
// //         svgOptions: { color: "#c92d6a", radius: 0.45 },
// //       });
// //     });

// //     return map.getSVG({
// //       radius: 0.22,
// //       color: "currentColor",
// //       shape: "circle",
// //       backgroundColor: "transparent",
// //     });
// //   }, []);

// //   return (
// //     <div
// //       role="img"
// //       aria-label={`World map with offices in ${offices
// //         .map((o) => o.country)
// //         .join(", ")}`}
// //       className="mx-auto w-full max-w-5xl text-foreground/20 [&>svg]:h-auto [&>svg]:w-full"
// //       dangerouslySetInnerHTML={{ __html: svg }}
// //     />
// //   );
// // }

// // /* -------------------------------------------------------------------------- */
// // /*  Page sections                                                             */
// // /* -------------------------------------------------------------------------- */
// // function ContactHero() {
// //   return (
// //     <section className="relative overflow-hidden bg-muted">
// //       {/* decorative pills, built from theme tokens */}
// //       <div aria-hidden className="pointer-events-none absolute inset-0">
// //         <div className="absolute top-[18%] -left-[10%] h-24 w-[70%] -rotate-[28deg] rounded-full bg-gradient-to-r from-chart-3 to-chart-1 opacity-70 blur-xl" />
// //         <div className="absolute top-[52%] -left-[20%] h-32 w-[90%] -rotate-[26deg] rounded-full bg-gradient-to-r from-chart-1 via-chart-3 to-accent opacity-70 blur-xl" />
// //         <div className="absolute top-[40%] -left-[8%] h-14 w-[30%] -rotate-[26deg] rounded-full bg-accent opacity-90 blur-lg" />
// //         <div className="absolute -top-8 right-[4%] h-28 w-48 rotate-[18deg] rounded-full bg-primary/40 blur-2xl" />
// //       </div>

// //       <div className="content-container section-padding relative grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
// //         <div className="max-w-lg lg:pt-6">
// //           <h1 className="text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.08] font-medium tracking-tight text-balance text-foreground">
// //             Seeing is believing.
// //           </h1>
// //           <p className="mt-6 text-base leading-relaxed text-pretty text-foreground/80 sm:text-lg">
// //             We&rsquo;d love to show you a demo in action. Get specific use
// //             cases, personalized pricing, and answers to all your questions.
// //           </p>
// //         </div>

// //         <FlipForm />
// //       </div>
// //     </section>
// //   );
// // }

// // function WhereWeWork() {
// //   return (
// //     <section className="section-padding">
// //       <div className="content-container">
// //         <div className="mx-auto mb-8 max-w-2xl space-y-3 text-center">
// //           <h2 className="section-title">Where we work</h2>
// //           <p className="section-lead">
// //             We operate globally, but our physical mail goes here.
// //           </p>
// //         </div>

// //         <WorldMap />

// //         <ul className="mx-auto mt-6 grid max-w-6xl gap-y-8 sm:grid-cols-2 lg:grid-cols-5 lg:divide-x lg:divide-border">
// //           {offices.map((o) => (
// //             <li key={o.country} className="px-4 text-center">
// //               <p className="mb-2 text-xs font-medium text-primary">
// //                 {o.country}
// //               </p>
// //               <address className="text-base leading-snug text-foreground not-italic">
// //                 {o.lines.map((line) => (
// //                   <span key={line} className="block">
// //                     {line}
// //                   </span>
// //                 ))}
// //               </address>
// //             </li>
// //           ))}
// //         </ul>
// //       </div>
// //     </section>
// //   );
// // }

// // export function Contact() {
// //   return (
// //     <main className="bg-background font-sans">
// //       <ContactHero />
// //       <WhereWeWork />
// //     </main>
// //   );
// // }

// // export default Contact;
// "use client";

// import * as React from "react";
// import DottedMap from "dotted-map";
// import { easeOut, motion } from "motion/react";
// import {
//   IconArrowLeft,
//   IconCalendarEvent,
//   IconCheck,
//   IconChevronDown,
//   IconShieldCheck,
// } from "@tabler/icons-react";

// /* -------------------------------------------------------------------------- */
// /*  TEMP BUTTON — swap this for your own button system:                       */
// /*  import { Button } from "@/components/ui/button";                          */
// /* -------------------------------------------------------------------------- */
// function Button({
//   variant = "primary",
//   className = "",
//   children,
//   ...props
// }) {
//   const styles = {
//     primary:
//       "bg-foreground text-background hover:bg-foreground/85 border border-transparent",
//     brand:
//       "bg-primary text-primary-foreground hover:bg-primary/90 border border-transparent",
//     outline:
//       "bg-transparent text-foreground border-border hover:bg-muted border",
//   };
//   return (
//     <button
//       className={`inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]} ${className}`}
//       {...props}
//     >
//       {children}
//     </button>
//   );
// }

// /* -------------------------------------------------------------------------- */
// /*  Form primitives                                                           */
// /* -------------------------------------------------------------------------- */
// const fieldClass =
//   "h-11 w-full rounded-lg border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-foreground/40 focus:ring-2 focus:ring-ring/15 focus:outline-none";

// function Field({ label, required, children, className = "" }) {
//   return (
//     <label className={`flex flex-col gap-1.5 ${className}`}>
//       <span className="text-sm font-medium text-foreground">
//         {label}
//         {required && <span className="text-destructive">*</span>}
//       </span>
//       {children}
//     </label>
//   );
// }

// function Select({ children, ...props }) {
//   return (
//     <div className="relative">
//       <select
//         className={`${fieldClass} cursor-pointer appearance-none pr-10`}
//         {...props}
//       >
//         {children}
//       </select>
//       <IconChevronDown
//         size={18}
//         className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-foreground"
//       />
//     </div>
//   );
// }

// const industries = [
//   "Media & Entertainment",
//   "Sports",
//   "Advertising",
//   "Education",
//   "Security & Surveillance",
//   "Retail & E-commerce",
//   "Other",
// ];

// const dialCodes = [
//   { code: "+91", label: "IN" },
//   { code: "+1", label: "US" },
//   { code: "+44", label: "UK" },
//   { code: "+61", label: "AU" },
//   { code: "+81", label: "JP" },
//   { code: "+62", label: "ID" },
// ];

// /* -------------------------------------------------------------------------- */
// /*  FRONT — contact form                                                      */
// /* -------------------------------------------------------------------------- */
// function FormFace({ onBook }) {
//   const [sent, setSent] = React.useState(false);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // TODO: send FormData(e.currentTarget) to your API
//     setSent(true);
//   };

//   return (
//     <form onSubmit={handleSubmit} className="flex flex-col gap-5">
//       <div className="flex flex-wrap items-center justify-between gap-3">
//         <h2 className="text-3xl font-semibold tracking-tight text-foreground">
//           Let&rsquo;s talk
//         </h2>
//         <Button type="button" variant="outline" onClick={onBook}>
//           <IconCalendarEvent size={18} stroke={1.75} />
//           Book a call
//         </Button>
//       </div>

//       <div className="grid gap-5 sm:grid-cols-2">
//         <Field label="First name" required>
//           <input
//             required
//             name="firstName"
//             placeholder="Enter here"
//             className={fieldClass}
//           />
//         </Field>
//         <Field label="Last name" required>
//           <input
//             required
//             name="lastName"
//             placeholder="Enter here"
//             className={fieldClass}
//           />
//         </Field>
//       </div>

//       <Field label="Work email" required>
//         <input
//           required
//           type="email"
//           name="email"
//           placeholder="Enter here"
//           className={fieldClass}
//         />
//       </Field>

//       <Field label="Company name" required>
//         <input
//           required
//           name="company"
//           placeholder="Enter here"
//           className={fieldClass}
//         />
//       </Field>

//       <Field label="Phone number">
//         <div className="flex gap-2">
//           <div className="w-28 shrink-0">
//             <Select name="dialCode" defaultValue="+91" aria-label="Country code">
//               {dialCodes.map((d) => (
//                 <option key={d.label} value={d.code}>
//                   {d.label} {d.code}
//                 </option>
//               ))}
//             </Select>
//           </div>
//           <input
//             type="tel"
//             name="phone"
//             placeholder="Phone number"
//             className={fieldClass}
//           />
//         </div>
//       </Field>

//       <Field label="Industry">
//         <Select name="industry" defaultValue="">
//           <option value="" disabled>
//             Select industry
//           </option>
//           {industries.map((i) => (
//             <option key={i} value={i}>
//               {i}
//             </option>
//           ))}
//         </Select>
//       </Field>

//       <Field label="Additional context">
//         <textarea
//           name="context"
//           rows={3}
//           placeholder="Describe your use case so we can connect you with the right person."
//           className={`${fieldClass} h-auto resize-y py-3 leading-snug`}
//         />
//       </Field>

//       <Field label="Estimated video library size">
//         <input
//           name="librarySize"
//           placeholder="e.g. 5,000 hours"
//           className={fieldClass}
//         />
//       </Field>

//       <p className="text-xs text-muted-foreground">
//         By clicking the submit button, you agree to our{" "}
//         <a href="/privacy" className="text-primary underline underline-offset-2">
//           Privacy Policy
//         </a>
//         .
//       </p>

//       {/* Placeholder — replace with your real reCAPTCHA widget */}
//       <div className="flex h-14 w-fit items-center gap-3 rounded-md border border-border bg-muted px-4 text-xs font-medium text-muted-foreground">
//         <IconShieldCheck size={22} stroke={1.5} className="text-primary" />
//         Protected by reCAPTCHA
//       </div>

//       <div className="flex items-center justify-end gap-4">
//         {sent && (
//           <span
//             role="status"
//             className="inline-flex items-center gap-1.5 text-sm text-muted-foreground"
//           >
//             <IconCheck size={16} className="text-chart-1" /> Thanks, we&rsquo;ll
//             be in touch.
//           </span>
//         )}
//         <Button type="submit">Submit</Button>
//       </div>
//     </form>
//   );
// }

// /* -------------------------------------------------------------------------- */
// /*  BACK — Calendly                                                           */
// /* -------------------------------------------------------------------------- */
// // Your Calendly event link, e.g. https://calendly.com/your-team/30min
// const CALENDLY_URL = "https://calendly.com/your-username/30min";

// function BookFace({ onBack, active }) {
//   const [src, setSrc] = React.useState(null);
//   const [loaded, setLoaded] = React.useState(false);

//   // Load Calendly only once the person first opens this side
//   React.useEffect(() => {
//     if (!active || src) return;
//     const params = new URLSearchParams({
//       embed_domain: window.location.hostname,
//       embed_type: "Inline",
//       hide_gdpr_banner: "1",
//       hide_landing_page_details: "1",
//       primary_color: "c92d6a", // your --primary
//       text_color: "000000",
//       background_color: "ffffff",
//     });
//     setSrc(`${CALENDLY_URL}?${params.toString()}`);
//   }, [active, src]);

//   return (
//     <div className="flex h-full flex-col gap-5">
//       <div className="flex flex-wrap items-center justify-between gap-3">
//         <h2 className="text-3xl font-semibold tracking-tight text-foreground">
//           Book a call
//         </h2>
//         <Button type="button" variant="outline" onClick={onBack}>
//           <IconArrowLeft size={18} stroke={1.75} />
//           Back to form
//         </Button>
//       </div>

//       <div className="relative min-h-[700px] flex-1 overflow-hidden rounded-lg border border-border bg-background">
//         {!loaded && (
//           <div className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">
//             Loading calendar…
//           </div>
//         )}
//         {src && (
//           <iframe
//             src={src}
//             title="Book a call with our team"
//             onLoad={() => setLoaded(true)}
//             className="absolute inset-0 h-full w-full border-0"
//           />
//         )}
//       </div>
//     </div>
//   );
// }

// /* -------------------------------------------------------------------------- */
// /*  Flip card wrapper                                                         */
// /* -------------------------------------------------------------------------- */
// function FlipForm() {
//   const [flipped, setFlipped] = React.useState(false);
//   const frontRef = React.useRef(null);
//   const backRef = React.useRef(null);

//   // keep the hidden face out of the tab order / pointer events
//   React.useEffect(() => {
//     if (frontRef.current) frontRef.current.inert = flipped;
//     if (backRef.current) backRef.current.inert = !flipped;
//   }, [flipped]);

//   const transition = { duration: 0.6, ease: easeOut };
//   const face =
//     "col-start-1 row-start-1 rounded-xl bg-card p-6 shadow-xl sm:p-10 [backface-visibility:hidden]";

//   return (
//     <div className="grid w-full [perspective:1600px]">
//       <motion.div
//         ref={frontRef}
//         className={face}
//         initial={false}
//         animate={{ rotateY: flipped ? -180 : 0 }}
//         transition={transition}
//         style={{ transformStyle: "preserve-3d" }}
//         aria-hidden={flipped}
//       >
//         <FormFace onBook={() => setFlipped(true)} />
//       </motion.div>

//       <motion.div
//         ref={backRef}
//         className={face}
//         initial={false}
//         animate={{ rotateY: flipped ? 0 : 180 }}
//         transition={transition}
//         style={{ transformStyle: "preserve-3d" }}
//         aria-hidden={!flipped}
//       >
//         <BookFace active={flipped} onBack={() => setFlipped(false)} />
//       </motion.div>
//     </div>
//   );
// }

// /* -------------------------------------------------------------------------- */
// /*  Offices + dotted map                                                      */
// /* -------------------------------------------------------------------------- */
// const offices = [
//   {
//     country: "United States",
//     lat: 37.7749,
//     lng: -122.4194,
//     lines: ["535 Mission St,", "San Francisco,", "CA 94105"],
//   },
//   {
//     country: "United Kingdom",
//     lat: 51.5072,
//     lng: -0.1276,
//     lines: ["22 Bishopsgate,", "London,", "EC2N 4BQ"],
//   },
//   {
//     country: "India",
//     lat: 13.0827,
//     lng: 80.2707,
//     lines: ["VBC Solitaire, 47/49", "Bazullah Rd, TNagar,", "Chennai, TN 600017"],
//   },
//   {
//     country: "Japan",
//     lat: 35.6762,
//     lng: 139.6503,
//     lines: ["1-9-2 Marunouchi,", "Chiyoda City,", "Tokyo 100-0005"],
//   },
//   {
//     country: "Australia",
//     lat: -33.8688,
//     lng: 151.2093,
//     lines: ["1 Martin Pl,", "Sydney,", "NSW 2000"],
//   },
// ];

// function WorldMap() {
//   const svg = React.useMemo(() => {
//     const map = new DottedMap({ height: 60, grid: "diagonal" });

//     offices.forEach(({ lat, lng }) => {
//       // soft halo first, solid pin on top (hex values: SVG fill can't read CSS vars)
//       map.addPin({
//         lat,
//         lng,
//         svgOptions: { color: "rgba(201, 45, 106, 0.22)", radius: 1.1 },
//       });
//       map.addPin({
//         lat,
//         lng,
//         svgOptions: { color: "#c92d6a", radius: 0.45 },
//       });
//     });

//     return map.getSVG({
//       radius: 0.22,
//       color: "currentColor",
//       shape: "circle",
//       backgroundColor: "transparent",
//     });
//   }, []);

//   return (
//     <div
//       role="img"
//       aria-label={`World map with offices in ${offices
//         .map((o) => o.country)
//         .join(", ")}`}
//       className="mx-auto w-full max-w-5xl text-foreground/20 [&>svg]:h-auto [&>svg]:w-full"
//       dangerouslySetInnerHTML={{ __html: svg }}
//     />
//   );
// }

// /* -------------------------------------------------------------------------- */
// /*  Page sections                                                             */
// /* -------------------------------------------------------------------------- */
// function ContactHero() {
//   return (
//     <section className="relative overflow-hidden bg-muted">
//       {/* decorative pills, built from theme tokens */}
//       <div aria-hidden className="pointer-events-none absolute inset-0">
//         <div className="absolute top-[18%] -left-[10%] h-24 w-[70%] -rotate-[28deg] rounded-full bg-gradient-to-r from-chart-3 to-chart-1 opacity-70 blur-xl" />
//         <div className="absolute top-[52%] -left-[20%] h-32 w-[90%] -rotate-[26deg] rounded-full bg-gradient-to-r from-chart-1 via-chart-3 to-accent opacity-70 blur-xl" />
//         <div className="absolute top-[40%] -left-[8%] h-14 w-[30%] -rotate-[26deg] rounded-full bg-accent opacity-90 blur-lg" />
//         <div className="absolute -top-8 right-[4%] h-28 w-48 rotate-[18deg] rounded-full bg-primary/40 blur-2xl" />
//       </div>

//       <div className="content-container section-padding relative grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
//         <div className="max-w-lg lg:pt-6">
//           <h1 className="text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.08] font-medium tracking-tight text-balance text-foreground">
//             Seeing is believing.
//           </h1>
//           <p className="mt-6 text-base leading-relaxed text-pretty text-foreground/80 sm:text-lg">
//             We&rsquo;d love to show you a demo in action. Get specific use
//             cases, personalized pricing, and answers to all your questions.
//           </p>
//         </div>

//         <FlipForm />
//       </div>
//     </section>
//   );
// }

// function WhereWeWork() {
//   return (
//     <section className="section-padding">
//       <div className="content-container">
//         <div className="mx-auto mb-8 max-w-2xl space-y-3 text-center">
//           <h2 className="section-title">Where we work</h2>
//           <p className="section-lead">
//             We operate globally, but our physical mail goes here.
//           </p>
//         </div>

//         <WorldMap />

//         <ul className="mx-auto mt-6 grid max-w-6xl gap-y-8 sm:grid-cols-2 lg:grid-cols-5 lg:divide-x lg:divide-border">
//           {offices.map((o) => (
//             <li key={o.country} className="px-4 text-center">
//               <p className="mb-2 text-xs font-medium text-primary">
//                 {o.country}
//               </p>
//               <address className="text-base leading-snug text-foreground not-italic">
//                 {o.lines.map((line) => (
//                   <span key={line} className="block">
//                     {line}
//                   </span>
//                 ))}
//               </address>
//             </li>
//           ))}
//         </ul>
//       </div>
//     </section>
//   );
// }

// export function Contact() {
//   return (
//     <main className="bg-background font-sans">
//       <ContactHero />
//       <WhereWeWork />
//     </main>
//   );
// }

// export default Contact;
"use client";

import * as React from "react";
import DottedMap from "dotted-map";
import { easeOut, motion } from "motion/react";
import {
  IconArrowLeft,
  IconCalendarEvent,
  IconCheck,
  IconChevronDown,
  IconMail,
  IconMapPin,
  IconPhone,
  IconShieldCheck,
} from "@tabler/icons-react";

/* -------------------------------------------------------------------------- */
/*  TEMP BUTTON — swap this for your own button system:                       */
/*  import { Button } from "@/components/ui/button";                          */
/* -------------------------------------------------------------------------- */
function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}) {
  const styles = {
    primary:
      "bg-foreground text-background hover:bg-foreground/85 border border-transparent",
    brand:
      "bg-primary text-primary-foreground hover:bg-primary/90 border border-transparent",
    outline:
      "bg-transparent text-foreground border-border hover:bg-muted border",
  };
  return (
    <button
      className={`inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/*  Form primitives                                                           */
/* -------------------------------------------------------------------------- */
const fieldClass =
  "h-11 w-full rounded-lg border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-foreground/40 focus:ring-2 focus:ring-ring/15 focus:outline-none";

function Field({ label, required, children, className = "" }) {
  return (
    <label className={`flex flex-col gap-1.5 ${className}`}>
      <span className="text-sm font-medium text-foreground">
        {label}
        {required && <span className="text-destructive">*</span>}
      </span>
      {children}
    </label>
  );
}

function Select({ children, ...props }) {
  return (
    <div className="relative">
      <select
        className={`${fieldClass} cursor-pointer appearance-none pr-10`}
        {...props}
      >
        {children}
      </select>
      <IconChevronDown
        size={18}
        className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-foreground"
      />
    </div>
  );
}

const industries = [
  "Media & Entertainment",
  "Sports",
  "Advertising",
  "Education",
  "Security & Surveillance",
  "Retail & E-commerce",
  "Other",
];

const dialCodes = [
  { code: "+91", label: "IN" },
  { code: "+1", label: "US" },
  { code: "+44", label: "UK" },
  { code: "+61", label: "AU" },
  { code: "+81", label: "JP" },
  { code: "+62", label: "ID" },
];

/* -------------------------------------------------------------------------- */
/*  FRONT — contact form                                                      */
/* -------------------------------------------------------------------------- */
function FormFace({ onBook }) {
  const [sent, setSent] = React.useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: send FormData(e.currentTarget) to your API
    setSent(true);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-3xl font-semibold tracking-tight text-foreground">
          Let&rsquo;s talk
        </h2>
        <Button type="button" variant="outline" onClick={onBook}>
          <IconCalendarEvent size={18} stroke={1.75} />
          Book a call
        </Button>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="First name" required>
          <input
            required
            name="firstName"
            placeholder="Enter here"
            className={fieldClass}
          />
        </Field>
        <Field label="Last name" required>
          <input
            required
            name="lastName"
            placeholder="Enter here"
            className={fieldClass}
          />
        </Field>
      </div>

      <Field label="Work email" required>
        <input
          required
          type="email"
          name="email"
          placeholder="Enter here"
          className={fieldClass}
        />
      </Field>

      <Field label="Company name" required>
        <input
          required
          name="company"
          placeholder="Enter here"
          className={fieldClass}
        />
      </Field>

      <Field label="Phone number">
        <div className="flex gap-2">
          <div className="w-28 shrink-0">
            <Select name="dialCode" defaultValue="+91" aria-label="Country code">
              {dialCodes.map((d) => (
                <option key={d.label} value={d.code}>
                  {d.label} {d.code}
                </option>
              ))}
            </Select>
          </div>
          <input
            type="tel"
            name="phone"
            placeholder="Phone number"
            className={fieldClass}
          />
        </div>
      </Field>

      <Field label="Industry">
        <Select name="industry" defaultValue="">
          <option value="" disabled>
            Select industry
          </option>
          {industries.map((i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </Select>
      </Field>

      <Field label="Additional context">
        <textarea
          name="context"
          rows={3}
          placeholder="Describe your use case so we can connect you with the right person."
          className={`${fieldClass} h-auto resize-y py-3 leading-snug`}
        />
      </Field>

      <Field label="Estimated video library size">
        <input
          name="librarySize"
          placeholder="e.g. 5,000 hours"
          className={fieldClass}
        />
      </Field>

      <p className="text-xs text-muted-foreground">
        By clicking the submit button, you agree to our{" "}
        <a href="/privacy" className="text-primary underline underline-offset-2">
          Privacy Policy
        </a>
        .
      </p>

      {/* Placeholder — replace with your real reCAPTCHA widget */}
      <div className="flex h-14 w-fit items-center gap-3 rounded-md border border-border bg-muted px-4 text-xs font-medium text-muted-foreground">
        <IconShieldCheck size={22} stroke={1.5} className="text-primary" />
        Protected by reCAPTCHA
      </div>

      <div className="flex items-center justify-end gap-4">
        {sent && (
          <span
            role="status"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground"
          >
            <IconCheck size={16} className="text-chart-1" /> Thanks, we&rsquo;ll
            be in touch.
          </span>
        )}
        <Button type="submit">Submit</Button>
      </div>
    </form>
  );
}

/* -------------------------------------------------------------------------- */
/*  BACK — Calendly                                                           */
/* -------------------------------------------------------------------------- */
// Your Calendly event link, e.g. https://calendly.com/your-team/30min
// const CALENDLY_URL = "https://calendly.com/revvknew/new-meeting-1";

// function BookFace({ onBack, active }) {
//   const [src, setSrc] = React.useState(null);
//   const [loaded, setLoaded] = React.useState(false);

//   // Load Calendly only once the person first opens this side
//   React.useEffect(() => {
//     if (!active || src) return;
//     const params = new URLSearchParams({
//       embed_domain: window.location.hostname,
//       embed_type: "Inline",
//       hide_gdpr_banner: "1",
//       hide_landing_page_details: "1",
//       primary_color: "c92d6a", // your --primary
//       text_color: "000000",
//       background_color: "ffffff",
//     });
//     setSrc(`${CALENDLY_URL}?${params.toString()}`);
//   }, [active, src]);

//   return (
//     <div className="flex h-full flex-col gap-5">
//       <div className="flex flex-wrap items-center justify-between gap-3">
//         <h2 className="text-3xl font-semibold tracking-tight text-foreground">
//           Book a call
//         </h2>
//         <Button type="button" variant="outline" onClick={onBack}>
//           <IconArrowLeft size={18} stroke={1.75} />
//           Back to form
//         </Button>
//       </div>

//       <div className="relative min-h-175 flex-1 overflow-hidden rounded-lg border border-border bg-background">
//         {!loaded && (
//           <div className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">
//             Loading calendar…
//           </div>
//         )}
//         {src && (
//           <iframe
//             src={src}
//             title="Book a call with our team"
//             onLoad={() => setLoaded(true)}
//             className="absolute inset-0 h-full w-full border-0"
//           />
//         )}
//       </div>
//     </div>
//   );
// }
/* -------------------------------------------------------------------------- */
/*  BACK — Calendly (blended into the card)                                   */
/*  Replace the old CALENDLY_URL + BookFace block in contact.jsx with this.   */
/*  Needs: React, Button, IconArrowLeft (already imported in contact.jsx).    */
/* -------------------------------------------------------------------------- */
const CALENDLY_URL = "https://calendly.com/revvknew/new-meeting-1";

// Reads your global theme tokens so Calendly uses the same colors as the card
// (works for light and dark because it reads the live computed values).
function getCalendlyTheme() {
  const styles = getComputedStyle(document.documentElement);
  const hex = (name, fallback) => {
    const v = styles.getPropertyValue(name).trim();
    return /^#[0-9a-f]{6}$/i.test(v) ? v.slice(1) : fallback;
  };
  return {
    background_color: hex("--card", "fdfdfd"),
    text_color: hex("--foreground", "000000"),
    primary_color: hex("--primary", "c92d6a"),
  };
}

function BookFace({ onBack, active }) {
  const [src, setSrc] = React.useState(null);
  const [loaded, setLoaded] = React.useState(false);

  // Load Calendly only once the person first opens this side
  React.useEffect(() => {
    if (!active || src) return;
    const params = new URLSearchParams({
      embed_domain: window.location.hostname,
      embed_type: "Inline",
      hide_gdpr_banner: "1",
      hide_landing_page_details: "1",
      ...getCalendlyTheme(),
    });
    setSrc(`${CALENDLY_URL}?${params.toString()}`);
  }, [active, src]);

  return (
    <div className="flex h-full min-w-0 flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground">
            Book a call
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Pick a time that suits you. We&rsquo;ll send the invite right away.
          </p>
        </div>
        <Button type="button" variant="outline" onClick={onBack}>
          <IconArrowLeft size={18} stroke={1.75} />
          Back to form
        </Button>
      </div>

      {/* No border, no inner box: Calendly sits directly on the card.
          The negative margins cancel Calendly's own side padding so the
          calendar lines up with the heading above it. */}
      <div className="relative -mx-4 min-h-190 flex-1 sm:-mx-6">
        {!loaded && (
          <div className="absolute inset-0 flex flex-col gap-3 px-4 pt-6 sm:px-6">
            <div className="h-5 w-40 animate-pulse rounded-full bg-muted" />
            <div className="h-72 w-full animate-pulse rounded-xl bg-muted" />
          </div>
        )}
        {src && (
          <iframe
            src={src}
            title="Book a call with our team"
            onLoad={() => setLoaded(true)}
            className={`absolute inset-0 h-full w-full border-0 bg-transparent transition-opacity duration-300 ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Flip card wrapper                                                         */
/* -------------------------------------------------------------------------- */
function FlipForm() {
  const [flipped, setFlipped] = React.useState(false);
  const frontRef = React.useRef(null);
  const backRef = React.useRef(null);

  // keep the hidden face out of the tab order / pointer events
  React.useEffect(() => {
    if (frontRef.current) frontRef.current.inert = flipped;
    if (backRef.current) backRef.current.inert = !flipped;
  }, [flipped]);

  const transition = { duration: 0.6, ease: easeOut };
  const face =
    "col-start-1 row-start-1 rounded-xl bg-card p-6 shadow-xl sm:p-10 [backface-visibility:hidden]";

  return (
    <div className="grid w-full perspective-[1600px]">
      <motion.div
        ref={frontRef}
        className={face}
        initial={false}
        animate={{ rotateY: flipped ? -180 : 0 }}
        transition={transition}
        style={{ transformStyle: "preserve-3d" }}
        aria-hidden={flipped}
      >
        <FormFace onBook={() => setFlipped(true)} />
      </motion.div>

      <motion.div
        ref={backRef}
        className={face}
        initial={false}
        animate={{ rotateY: flipped ? 0 : 180 }}
        transition={transition}
        style={{ transformStyle: "preserve-3d" }}
        aria-hidden={!flipped}
      >
        <BookFace active={flipped} onBack={() => setFlipped(false)} />
      </motion.div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Offices + dotted map                                                      */
/* -------------------------------------------------------------------------- */
const headquarter = {
  name: "Revvknew Media",
  address: "The One Tower, Floor 24, Sheikh Zayed Rd, Dubai, United Arab Emirates",
  email: "Salesnjagani@revvknew.com",
  phone: "+91 972 796 8708",
  lat: 25.2048,
  lng: 55.2708,
};

const offices = [
  {
    type: "Main Delivery Center",
    place: "Maharashtra, India",
    address: "Office No. 302, Success Square, Pandhari Nagar, Kharadi, Pune 411014",
    lat: 18.5204,
    lng: 73.8567,
  },
  {
    type: "Delivery Center",
    place: "Gujarat, India",
    address: "3rd Floor, Atlantis Heights Building, Near Genda Circle, Vadiwadi, Vadodara 390007",
    lat: 22.3072,
    lng: 73.1812,
  },
  {
    type: "Delivery Center",
    place: "Metro Manila, Philippines",
    address: "The Nexus Center, 1027 Metropolitan Ave, Makati, Metro Manila 1203",
    lat: 14.5547,
    lng: 121.0244,
  },
  {
    type: "Sales Office",
    place: "New York, USA",
    address: "561 7th Ave, 4th floor, New York 10018",
    lat: 40.7128,
    lng: -74.006,
  },
  {
    type: "Sales Office",
    place: "London, UK",
    address: "Level 3, Counting House, 53 Tooley St, London, SE1 2QN",
    lat: 51.5072,
    lng: -0.1276,
  },
];

function WorldMap() {
  const svg = React.useMemo(() => {
    const map = new DottedMap({ height: 50, grid: "diagonal" });

    // offices: orange pin + soft halo (hex/rgba: SVG fills can't read CSS vars)
    offices.forEach(({ lat, lng }) => {
      map.addPin({
        lat,
        lng,
        svgOptions: { color: "rgba(253, 130, 43, 0.28)", radius: 1.2 },
      });
      map.addPin({ lat, lng, svgOptions: { color: "#000000", radius: 0.5 } });
    });

    // headquarter: pink pin with a larger halo
    map.addPin({
      lat: headquarter.lat,
      lng: headquarter.lng,
      svgOptions: { color: "rgba(201, 45, 106, 0.28)", radius: 1.8 },
    });
    map.addPin({
      lat: headquarter.lat,
      lng: headquarter.lng,
      svgOptions: { color: "#c92d6a", radius: 0.7 },
    });

    return map.getSVG({
      radius: 0.22,
      color: "currentColor",
      shape: "circle",
      backgroundColor: "transparent",
    });
  }, []);

  return (
    <div
      role="img"
      aria-label="World map showing our headquarter in Dubai and offices in India, the Philippines, the USA and the UK"
      className="w-full max-w-lg text-foreground/25 [&>svg]:h-auto [&>svg]:w-full"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

function Offices() {
  return (
    <div className="flex flex-col gap-8">
           {/* Headquarter */}
      <div className="rounded-xl bg-card/70 p-5 backdrop-blur">
        <p className="text-xs font-medium text-primary">Headquarter</p>
        <h3 className="card-title mt-1">{headquarter.name}</h3>
        <address className="mt-3 flex flex-col gap-2 text-sm text-foreground not-italic">
          <span className="flex items-start gap-2">
            <IconMapPin size={18} className="mt-0.5 shrink-0 text-primary" />
            {headquarter.address}
          </span>
          <a
            href={`mailto:${headquarter.email}`}
            className="flex items-center gap-2 hover:text-primary"
          >
            <IconMail size={18} className="shrink-0 text-primary" />
            {headquarter.email}
          </a>
          <a
            href={`tel:${headquarter.phone.replace(/\s/g, "")}`}
            className="flex items-center gap-2 hover:text-primary"
          >
            <IconPhone size={18} className="shrink-0 text-primary" />
            <span>
              <span className="text-muted-foreground">Global contact </span>
              {headquarter.phone}
            </span>
          </a>
        </address>
      </div>

<div className="bg-card/70 p-2 backdrop-blur rounded-xl">
 <div className="flex items-center gap-4 text-xs text-muted-foreground p-4">
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-primary" /> Headquarter
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-chart-3" /> Offices
        </span>
      </div>
      <WorldMap />
</div>
      {/* Global offices */}
      <div>
        <h3 className="card-title mb-4">Global offices</h3>
        <ul className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
          {offices.map((o) => (
            <li key={o.place} className="border-l-2 border-chart-3/60 pl-3">
              <p className="text-xs font-medium text-chart-3">{o.type}</p>
              <p className="mt-0.5 text-sm font-semibold text-foreground">
                {o.place}
              </p>
              <address className="mt-1 text-sm leading-snug text-muted-foreground not-italic">
                {o.address}
              </address>
            </li>
          ))}
        </ul>
      </div>
     

   
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */
function BlurredLines() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute top-[6%] -left-[15%] h-16 w-[75%] -rotate-[28deg] rounded-full bg-gradient-to-r from-primary/70 to-chart-3/70 blur-2xl" />
      <div className="absolute top-[34%] -left-[25%] h-28 w-[100%] -rotate-[28deg] rounded-full bg-gradient-to-r from-chart-3/60 via-primary/50 to-chart-3/60 blur-3xl" />
      <div className="absolute top-[62%] -left-[10%] h-20 w-[80%] -rotate-[28deg] rounded-full bg-gradient-to-r from-primary/60 to-chart-3/70 blur-2xl" />
      <div className="absolute -right-[10%] bottom-[4%] h-24 w-[60%] -rotate-[28deg] rounded-full bg-gradient-to-r from-chart-3/60 to-primary/60 blur-3xl" />
      <div className="absolute -top-[4%] right-[10%] h-14 w-[40%] -rotate-[28deg] rounded-full bg-gradient-to-r from-primary/50 to-chart-3/50 blur-2xl" />
    </div>
  );
}

function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-background">
      <BlurredLines />

      <div className="content-container section-padding relative grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="flex max-w-xl flex-col gap-10">
          <div>
            <h1 className="text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.08] font-medium tracking-tight text-balance text-foreground">
              Seeing is believing.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-pretty text-foreground/80 sm:text-lg">
              We&rsquo;d love to show you a demo in action. Get specific use
              cases, personalized pricing, and answers to all your questions.
            </p>
          </div>

          <Offices />
        </div>

        <FlipForm />
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <main className="bg-background font-sans">
      <ContactHero />
    </main>
  );
}

export default Contact;