// 'use client';

// import * as React from 'react';
// import { easeOut, motion } from 'motion/react';
// import {
//   IconArrowLeft,
//   IconArrowRight,
//   IconCalendarEvent,
//   IconCheck,
//   IconChevronDown,
//   IconShieldCheck,
// } from '@tabler/icons-react';

// const Stats2 = () => {
//   return (
//     <section className=" ">
//       <div className="container">
//         <div className="grid gap-8 md:grid-cols-3">
//           <div className="grid gap-4 md:col-span-3 lg:grid-cols-3">
//             <div className="flex flex-col justify-between rounded-lg bg-accent p-6">
//               <div className="mb-4">
//                 <p className="text-lg text-muted-foreground">Streamlined workflows</p>
//               </div>
//               <div>
//                 <h3 className="text-4xl font-semibold">82%</h3>
//                 <p className="text-base text-foreground/80">of manual design tasks eliminated</p>
//               </div>
//             </div>

//             <div className="flex h-60 flex-col justify-between rounded-lg bg-accent p-6">
//               <div className="mb-4">
//                 <p className="text-lg text-muted-foreground">Design precision</p>
//               </div>
//               <div>
//                 <h3 className="text-4xl font-semibold">99.9%</h3>
//                 <p className="text-base text-foreground/80">design consistency</p>
//               </div>
//             </div>

//             <div className="flex h-60 flex-col justify-between rounded-lg bg-accent p-6">
//               <div className="mb-4">
//                 <p className="text-lg text-muted-foreground">Scalable design projects</p>
//               </div>
//               <div>
//                 <h3 className="text-4xl font-semibold">520K+</h3>
//                 <p className="text-base text-foreground/80">total design assets created</p>
//               </div>
//             </div>
//           </div>
//         </div>
//         <div className="flex flex-col justify-center p-6 py-20 text-center">
//           <div>
//             <h2 className="mb-4 text-3xl font-medium md:text-5xl">
//               Built for creativity, loved for efficiency
//             </h2>
//             <p className="mb-6 text-lg text-muted-foreground">
//               The design platform modern creative teams rely on
//             </p>
//           </div>
//           <div className="flex flex-col items-center gap-4">
//             <Button type="button" variant="outline">
//               <IconCalendarEvent size={18} stroke={1.75} />
//               Start designing free
//             </Button>
//             <p className="text-xs text-muted-foreground">
//               10-project trial, no credit card required
//             </p>
//             <a className="flex items-center gap-2 text-sm text-blue-500 hover:text-blue-600">
//               <span>★ ★ ★ ★ ★</span>
//               <span className="text-md text-primary">Google reviews</span>
//               <IconArrowRight className="h-4 w-4" />
//             </a>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// function Button({ variant = 'primary', className = '', children, ...props }) {
//   const styles = {
//     primary: 'bg-foreground text-background hover:bg-foreground/85 border border-transparent',
//     brand: 'bg-primary text-primary-foreground hover:bg-primary/90 border border-transparent',
//     outline: 'bg-transparent text-foreground border-border hover:bg-muted border',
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

// const fieldClass =
//   'h-11 w-full rounded-lg border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-foreground/40 focus:ring-2 focus:ring-ring/15 focus:outline-none';

// function Field({ label, required, children, className = '' }) {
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
//       <select className={`${fieldClass} cursor-pointer appearance-none pr-10`} {...props}>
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
//   'Media & Entertainment',
//   'Sports',
//   'Advertising',
//   'Education',
//   'Security & Surveillance',
//   'Retail & E-commerce',
//   'Other',
// ];

// const dialCodes = [
//   { code: '+91', label: 'IN' },
//   { code: '+1', label: 'US' },
//   { code: '+44', label: 'UK' },
//   { code: '+61', label: 'AU' },
//   { code: '+81', label: 'JP' },
//   { code: '+62', label: 'ID' },
// ];

// function FormFace({ onBook }) {
//   const [sent, setSent] = React.useState(false);

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     setSent(true);
//   };

//   return (
//     <form onSubmit={handleSubmit} className="flex flex-col gap-5">
//       <div className="flex flex-wrap items-center justify-between gap-3">
//         <h2 className="text-3xl font-semibold tracking-tight text-foreground">Let&rsquo;s talk</h2>
//         <Button type="button" variant="outline" onClick={onBook}>
//           <IconCalendarEvent size={18} stroke={1.75} />
//           Book a call
//         </Button>
//       </div>

//       <div className="grid gap-5 sm:grid-cols-2">
//         <Field label="First name" required>
//           <input required name="firstName" placeholder="Enter here" className={fieldClass} />
//         </Field>
//         <Field label="Last name" required>
//           <input required name="lastName" placeholder="Enter here" className={fieldClass} />
//         </Field>
//       </div>

//       <Field label="Work email" required>
//         <input required type="email" name="email" placeholder="Enter here" className={fieldClass} />
//       </Field>

//       <Field label="Company name" required>
//         <input required name="company" placeholder="Enter here" className={fieldClass} />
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
//           <input type="tel" name="phone" placeholder="Phone number" className={fieldClass} />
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
//         <input name="librarySize" placeholder="e.g. 5,000 hours" className={fieldClass} />
//       </Field>

//       <p className="text-xs text-muted-foreground">
//         By clicking the submit button, you agree to our{' '}
//         <a href="/privacy" className="text-primary underline underline-offset-2">
//           Privacy Policy
//         </a>
//         .
//       </p>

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
//             <IconCheck size={16} className="text-chart-1" /> Thanks, we&rsquo;ll be in touch.
//           </span>
//         )}
//         <Button type="submit">Submit</Button>
//       </div>
//     </form>
//   );
// }

// const CALENDLY_URL = 'https://calendly.com/revvknew/new-meeting-1';

// function getCalendlyTheme() {
//   const styles = getComputedStyle(document.documentElement);
//   const hex = (name, fallback) => {
//     const v = styles.getPropertyValue(name).trim();
//     return /^#[0-9a-f]{6}$/i.test(v) ? v.slice(1) : fallback;
//   };
//   return {
//     background_color: hex('--card', 'fdfdfd'),
//     text_color: hex('--foreground', '000000'),
//     primary_color: hex('--primary', 'c92d6a'),
//   };
// }

// function BookFace({ onBack, active }) {
//   const [src, setSrc] = React.useState(null);
//   const [loaded, setLoaded] = React.useState(false);

//   React.useEffect(() => {
//     if (!active || src) return;
//     const params = new URLSearchParams({
//       embed_domain: window.location.hostname,
//       embed_type: 'Inline',
//       hide_gdpr_banner: '1',
//       hide_landing_page_details: '1',
//       ...getCalendlyTheme(),
//     });
//     // eslint-disable-next-line react-hooks/set-state-in-effect
//     setSrc(`${CALENDLY_URL}?${params.toString()}`);
//   }, [active, src]);

//   return (
//     <div className="flex h-full min-w-0 flex-col gap-4">
//       <div className="flex flex-wrap items-center justify-between gap-3">
//         <div>
//           <h2 className="text-3xl font-semibold tracking-tight text-foreground">Book a call</h2>
//           <p className="mt-1 text-sm text-muted-foreground">
//             Pick a time that suits you. We&rsquo;ll send the invite right away.
//           </p>
//         </div>
//         <Button type="button" variant="outline" onClick={onBack}>
//           <IconArrowLeft size={18} stroke={1.75} />
//           Back to form
//         </Button>
//       </div>

//       <div className="relative -mx-4 min-h-190 flex-1 sm:-mx-6">
//         {!loaded && (
//           <div className="absolute inset-0 flex flex-col gap-3 px-4 pt-6 sm:px-6">
//             <div className="h-5 w-40 animate-pulse rounded-full bg-muted" />
//             <div className="h-72 w-full animate-pulse rounded-xl bg-muted" />
//           </div>
//         )}
//         {src && (
//           <iframe
//             src={src}
//             title="Book a call with our team"
//             onLoad={() => setLoaded(true)}
//             className={`absolute inset-0 h-full w-full border-0 bg-transparent transition-opacity duration-300 ${
//               loaded ? 'opacity-100' : 'opacity-0'
//             }`}
//           />
//         )}
//       </div>
//     </div>
//   );
// }

// function FlipForm() {
//   const [flipped, setFlipped] = React.useState(false);
//   const frontRef = React.useRef(null);
//   const backRef = React.useRef(null);

//   React.useEffect(() => {
//     if (frontRef.current) frontRef.current.inert = flipped;
//     if (backRef.current) backRef.current.inert = !flipped;
//   }, [flipped]);

//   const transition = { duration: 0.6, ease: easeOut };
//   const face =
//     'col-start-1 row-start-1 rounded-xl bg-card p-6 shadow-xl sm:p-10 [backface-visibility:hidden]';

//   return (
//     <div className="grid w-full perspective-[1600px]">
//       <motion.div
//         ref={frontRef}
//         className={face}
//         initial={false}
//         animate={{ rotateY: flipped ? -180 : 0 }}
//         transition={transition}
//         style={{ transformStyle: 'preserve-3d' }}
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
//         style={{ transformStyle: 'preserve-3d' }}
//         aria-hidden={!flipped}
//       >
//         <BookFace active={flipped} onBack={() => setFlipped(false)} />
//       </motion.div>
//     </div>
//   );
// }

// function ContactHero() {
//   return (
//     <section className="relative overflow-hidden bg-background">
//       <div className="content-container section-padding relative grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
//         <div className="flex max-w-xl flex-col gap-10">
//           <div>
//             <h1 className="text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.08] font-medium tracking-tight text-balance text-foreground">
//               Seeing is believing.
//             </h1>
//             <p className="mt-6 text-base leading-relaxed text-pretty text-foreground/80 sm:text-lg">
//               We&rsquo;d love to show you a demo in action. Get specific use cases, personalized
//               pricing, and answers to all your questions.
//             </p>
//           </div>
//           <Stats2 />
//         </div>

//         <FlipForm />
//       </div>
//     </section>
//   );
// }

// export function Contactv3() {
//   return (
//     <main className="bg-background font-sans">
//       <ContactHero />
//     </main>
//   );
// }

// export default Contactv3;
'use client';

import * as React from 'react';
import { easeOut, motion } from 'motion/react';
import {
  IconArrowLeft,
  IconArrowRight,
  IconCalendarEvent,
  IconCheck,
  IconChevronDown,
  IconFileAnalytics,
  IconKey,
  IconScan,
  IconShieldCheck,
} from '@tabler/icons-react';

function Button({ variant = 'primary', className = '', children, ...props }) {
  const styles = {
    primary: 'bg-foreground text-background hover:bg-foreground/90 border border-transparent',
    brand: 'bg-primary text-primary-foreground hover:bg-primary/90 border border-transparent',
    outline: 'bg-background/80 backdrop-blur-sm text-foreground border-border hover:bg-muted border',
  };
  return (
    <button
      className={`inline-flex h-11 cursor-pointer items-center justify-center gap-2 px-6 text-xs font-medium tracking-wider uppercase transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

const fieldClass =
  'h-11 w-full rounded-none border border-border bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-foreground focus:outline-none';

function Field({ label, required, children, className = '' }) {
  return (
    <label className={`flex flex-col gap-2 ${className}`}>
      <span className=" text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
        {label}
        {required && <span className="ml-1.5 text-muted-foreground/70">(REQUIRED)</span>}
      </span>
      {children}
    </label>
  );
}

function Select({ children, ...props }) {
  return (
    <div className="relative">
      <select className={`${fieldClass} cursor-pointer appearance-none pr-10`} {...props}>
        {children}
      </select>
      <IconChevronDown
        size={16}
        className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground"
      />
    </div>
  );
}

const industries = [
  'Media & Entertainment',
  'Sports',
  'Advertising',
  'Education',
  'Security & Surveillance',
  'Retail & E-commerce',
  'Other',
];

const dialCodes = [
  { code: '+91', label: 'IN' },
  { code: '+1', label: 'US' },
  { code: '+44', label: 'UK' },
  { code: '+61', label: 'AU' },
  { code: '+81', label: 'JP' },
  { code: '+62', label: 'ID' },
];

// function FormFace({ onBook }) {
//   const [sent, setSent] = React.useState(false);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setSent(true);
//   };

//   return (
//     <form onSubmit={handleSubmit} className="flex flex-col gap-5">
//       <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4">
//         <span className=" text-xs font-medium tracking-wider text-foreground uppercase">
//           Let&rsquo;s talk
//         </span>
//         <button
//           type="button"
//           onClick={onBook}
//           className="inline-flex cursor-pointer items-center gap-1.5 border border-border bg-muted/40 px-3 py-1.5  text-[11px] font-medium tracking-wider text-foreground uppercase transition-colors hover:bg-muted"
//         >
//           <IconCalendarEvent size={14} stroke={1.75} />
//           Book a call
//         </button>
//       </div>

//       <div className="grid gap-4 sm:grid-cols-2">
//         <Field label="First name" required>
//           <input required name="firstName" placeholder="Your first name" className={fieldClass} />
//         </Field>
//         <Field label="Last name" required>
//           <input required name="lastName" placeholder="Your last name" className={fieldClass} />
//         </Field>
//       </div>

//       <Field label="Work email" required>
//         <input
//           required
//           type="email"
//           name="email"
//           placeholder="you@company.com"
//           className={fieldClass}
//         />
//       </Field>

//       <Field label="Company name" required>
//         <input required name="company" placeholder="Company name" className={fieldClass} />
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
//           <input type="tel" name="phone" placeholder="Phone number" className={fieldClass} />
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

//       <Field label="Estimated video library size">
//         <input name="librarySize" placeholder="e.g. 5,000 hours" className={fieldClass} />
//       </Field>

//       <Field label="Additional context">
//         <textarea
//           name="context"
//           rows={3}
//           placeholder="Describe your use case so we can connect you with the right person."
//           className={`${fieldClass} h-auto resize-y py-3 leading-snug`}
//         />
//       </Field>

//       <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
//         <p className="text-[11px] text-muted-foreground">
//           By submitting, you agree to our{' '}
//           <a href="/privacy" className="text-foreground underline underline-offset-2">
//             Privacy Policy
//           </a>
//           .
//         </p>
//         <div className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
//           <IconShieldCheck size={15} stroke={1.5} className="text-blue-600" />
//           Protected by reCAPTCHA
//         </div>
//       </div>

//       <div className="flex flex-col gap-3 pt-1">
//         <Button type="submit" className="h-12 w-full rounded-none  text-xs tracking-widest">
//           SEND REQUEST
//         </Button>

//         {sent ? (
//           <p
//             role="status"
//             className="flex items-center justify-center gap-1.5 text-center text-xs text-emerald-600"
//           >
//             <IconCheck size={15} /> Thanks, we&rsquo;ll be in touch shortly.
//           </p>
//         ) : (
//           <p className="text-center text-xs text-muted-foreground">
//             We use this to route your request to the right team.
//           </p>
//         )}
//       </div>
//     </form>
//   );
// }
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

const CALENDLY_URL = 'https://calendly.com/revvknew/new-meeting-1';

function getCalendlyTheme() {
  const styles = getComputedStyle(document.documentElement);
  const hex = (name, fallback) => {
    const v = styles.getPropertyValue(name).trim();
    return /^#[0-9a-f]{6}$/i.test(v) ? v.slice(1) : fallback;
  };
  return {
    background_color: hex('--card', 'fdfdfd'),
    text_color: hex('--foreground', '000000'),
    primary_color: hex('--primary', 'c92d6a'),
  };
}

function BookFace({ onBack, active }) {
  const [src, setSrc] = React.useState(null);
  const [loaded, setLoaded] = React.useState(false);

  React.useEffect(() => {
    if (!active || src) return;
    const params = new URLSearchParams({
      embed_domain: window.location.hostname,
      embed_type: 'Inline',
      hide_gdpr_banner: '1',
      hide_landing_page_details: '1',
      ...getCalendlyTheme(),
    });
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSrc(`${CALENDLY_URL}?${params.toString()}`);
  }, [active, src]);

  return (
    <div className="flex h-full min-w-0 flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4">
        <div>
          <h2 className=" text-xs font-medium tracking-wider text-foreground uppercase">
            Book a call
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Pick a time that suits you. We&rsquo;ll send the invite right away.
          </p>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-1.5 border border-border bg-muted/40 px-3 py-1.5  text-[11px] font-medium tracking-wider text-foreground uppercase transition-colors hover:bg-muted"
        >
          <IconArrowLeft size={14} stroke={1.75} />
          Back to form
        </button>
      </div>

      <div className="relative -mx-4 min-h-[680px] flex-1 sm:-mx-6">
        {!loaded && (
          <div className="absolute inset-0 flex flex-col gap-3 px-4 pt-6 sm:px-6">
            <div className="h-5 w-40 animate-pulse bg-muted" />
            <div className="h-72 w-full animate-pulse bg-muted" />
          </div>
        )}
        {src && (
          <iframe
            src={src}
            title="Book a call with our team"
            onLoad={() => setLoaded(true)}
            className={`absolute inset-0 h-full w-full border-0 bg-transparent transition-opacity duration-300 ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
      </div>
    </div>
  );
}

// function FlipForm() {
//   const [flipped, setFlipped] = React.useState(false);
//   const frontRef = React.useRef(null);
//   const backRef = React.useRef(null);

//   React.useEffect(() => {
//     if (frontRef.current) frontRef.current.inert = flipped;
//     if (backRef.current) backRef.current.inert = !flipped;
//   }, [flipped]);

//   const transition = { duration: 0.6, ease: easeOut };
//   const face =
//     'col-start-1 row-start-1 rounded-sm border border-border/50 bg-card p-6 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.12)] sm:p-9 [backface-visibility:hidden]';

//   return (
//     <div className="grid w-full perspective-[1600px]">
//       <motion.div
//         ref={frontRef}
//         className={face}
//         initial={false}
//         animate={{ rotateY: flipped ? -180 : 0 }}
//         transition={transition}
//         style={{ transformStyle: 'preserve-3d' }}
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
//         style={{ transformStyle: 'preserve-3d' }}
//         aria-hidden={!flipped}
//       >
//         <BookFace active={flipped} onBack={() => setFlipped(false)} />
//       </motion.div>
//     </div>
//   );
// }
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


const stats = [
  { value: '82%', label: 'MANUAL TASKS ELIMINATED' },
  { value: '99.9%', label: 'DESIGN CONSISTENCY' },
  { value: '520K+', label: 'ASSETS CREATED' },
];

const securityFeatures = [
  {
    icon: IconShieldCheck,
    title: 'SOC 2 Type II',
    description: 'Certified security controls.',
  },
  {
    icon: IconKey,
    title: 'Scoped OAuth',
    description: 'Least-privilege access, per tool and per user.',
  },
  {
    icon: IconFileAnalytics,
    title: 'Every action logged',
    description: 'User, team, project, action, and outcome.',
  },
  {
    icon: IconScan,
    title: 'SSO & SCIM',
    description: 'Single sign-on with directory-synced access.',
  },
];

function ContactHero() {
  return (
    <section className="relative bg-background">
      {/* Top Hero Band with Mesh Gradient Background */}
      <div className="relative overflow-hidden">
        {/* <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 65% 80% at 15% 15%, rgba(125, 168, 255, 0.72) 0%, transparent 60%),
              radial-gradient(ellipse 60% 75% at 88% 10%, rgba(145, 242, 245, 0.75) 0%, transparent 58%),
              radial-gradient(ellipse 55% 65% at 48% 58%, rgba(255, 255, 255, 0.92) 0%, transparent 65%),
              radial-gradient(ellipse 75% 70% at 35% 95%, rgba(118, 152, 255, 0.65) 0%, transparent 62%),
              linear-gradient(135deg, #c2d7ff 0%, #e8f4ff 50%, #c8f5f8 100%)
            `,
          }}
        /> */}
        <img
          src="https://img.magnific.com/free-vector/gradient-background-pink-color-design-vector_343694-4073.jpg?semt=ais_hybrid&w=740&q=80" // <-- replace with your image path or URL
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Optional soft tint/overlay so text stays high-contrast over busy photos */}
        {/* <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/55 via-white/35 to-background/85"
        /> */}

        {/* Hero Left Content Spacer (defines exact height of gradient band on desktop) */}
        <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-16 sm:px-10 lg:px-12 lg:pt-28 lg:pb-24">
          <div className="grid lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <h1 className="text-[clamp(2.5rem,4.5vw,3.75rem)] leading-[1.06] font-normal tracking-tight text-slate-950">
                  Seeing is believing.
                </h1>
                <p className="mt-5 max-w-md text-base leading-relaxed text-slate-800/90 sm:text-[17px]">
                  We&rsquo;d love to show you a demo in action. Get specific use cases, personalized
                  pricing, and answers to all your questions.
                </p>
              </div>

              {/* Trusted By / Social Proof Block inside Gradient Area */}
              <div className="mt-14">
                <p className=" text-[11px] font-medium tracking-widest text-slate-600 uppercase">
                  BUILT FOR CREATIVITY, LOVED FOR EFFICIENCY
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-6 text-slate-900">
                  <a
                    href="#reviews"
                    className="inline-flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-75"
                  >
                    <span className="tracking-tight text-slate-900">★ ★ ★ ★ ★</span>
                    <span>Google reviews</span>
                    <IconArrowRight className="h-3.5 w-3.5" />
                  </a>
                  <span className="hidden h-4 w-px bg-slate-900/20 sm:inline-block" />
                  <span className="text-xs text-slate-700">
                    10-project trial, no credit card required
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping Two-Column Grid: Left Stats/Security + Right Overlapping FlipForm */}
      <div className="relative mx-auto max-w-7xl px-6 pb-24 sm:px-10 lg:px-12">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Bottom Content: Stats Strip + Security List + Footer Links */}
          <div className="pt-10 lg:col-span-6 lg:pt-12">
            {/* 3-Column Metrics with Vertical Dividers */}
            <div className="grid grid-cols-3 border-b border-border/60 pb-10">
              {stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`${idx !== 0 ? 'border-l border-border pl-4 sm:pl-6' : 'pr-4'}`}
                >
                  <div className="text-2xl font-normal tracking-tight text-foreground sm:text-3xl">
                    {stat.value}
                  </div>
                  <div className="mt-1.5  text-[10px] tracking-wider text-muted-foreground uppercase sm:text-[11px]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Security Section */}
            <div className="pt-10">
              <p className=" text-[11px] font-medium tracking-widest text-blue-600 uppercase">
                SECURITY
              </p>
              <ul className="mt-5 flex flex-col gap-3.5">
                {securityFeatures.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.title} className="flex items-center gap-3 text-sm">
                      <Icon size={17} stroke={1.75} className="shrink-0 text-blue-600" />
                      <span className="text-foreground">
                        <strong className="font-semibold">{item.title}</strong>{' '}
                        <span className="text-muted-foreground">{item.description}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Bottom Support / Docs Links */}
            <p className="mt-12 text-xs text-muted-foreground">
              Existing customer or support question?{' '}
              <a
                href="/support"
                className="font-medium text-foreground underline underline-offset-4 hover:text-foreground/80"
              >
                Support
              </a>
              <span className="mx-2">&middot;</span>
              Just exploring?{' '}
              <a
                href="/docs"
                className="font-medium text-foreground underline underline-offset-4 hover:text-foreground/80"
              >
                Docs
              </a>
            </p>
          </div>

          {/* Right Column: Overlapping Flip Card pulled up into the Hero Gradient */}
          <div className="relative z-10 lg:col-span-6 lg:-mt-[410px]">
            <FlipForm />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contactv3() {
  return (
    <main className="bg-background font-sans antialiased">
      <ContactHero />
    </main>
  );
}

export default Contactv3;