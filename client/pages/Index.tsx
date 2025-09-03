import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Phone, ChevronRight, CheckCircle2 } from "lucide-react";
import { useMemo } from "react";

const skills = [
  "JavaScript", "TypeScript", "React.js", "Redux", "React Hook Form", "Zod",
  "Node.js", "Express.js", "jQuery", "HTML", "CSS", "TailwindCSS", "Bootstrap",
  "WordPress", "WooCommerce", "SQL", "MySQL", "MongoDB"
];

const projects = [
  {
    title: "Agorameter (Germany)",
    description:
      "Interactive platform visualizing real-time & historical energy data. Built changelog UI with like/dislike by version, fingerprinting, and a configurable data dashboard using reusable React components and robust form validation.",
    tech: ["React.js", "JavaScript", "HTML", "CSS", "Figma", "React Hook Form"],
    href: "https://www.agora-energiewende.de/en/"
  },
  {
    title: "California Vascular & Interventional",
    description:
      "Managed 6 medical websites in WordPress. Implemented OTP email validation to reduce spam, handled content updates, bug fixes, and feature enhancements.",
    tech: ["WordPress", "Elementor", "Gutenberg", "WPBakery", "PHP", "jQuery"],
    href: "https://cavascular.com/"
  },
  {
    title: "Defenda.eu (Europe)",
    description:
      "Responsive eCommerce for premium marine accessories. Built custom 'Add to Quote', integrated Mailchimp automation, optimized SEO & performance.",
    tech: ["WordPress", "WooCommerce", "PHP", "jQuery", "Stripe", "Mailchimp"],
    href: "https://defenda.eu/"
  },
  {
    title: "Ostnica Theme",
    description:
      "Scalable WordPress theme with customizable design controls, multi‑unit styling, and screen‑specific settings. Focused on clean, modular code.",
    tech: ["JavaScript", "jQuery", "WordPress", "Bootstrap", "HTML", "CSS"],
    href: "https://wordpress.org/themes/"
  }
];

export default function Index() {
  const jsonLd = useMemo(() => ({
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ritin Tiwari",
    jobTitle: "Web Developer, Frontend Developer",
    url: "https://ritintiwari.vercel.app/",
    email: "mailto:hello.ritintiwari@gmail.com",
    telephone: "+91-6267017439",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Jabalpur",
      addressCountry: "IN"
    },
    sameAs: [
      "https://github.com/",
      "https://www.linkedin.com/",
      "https://ritintiwari.vercel.app/"
    ]
  }), []);

  return (
    <main id="home" className="min-h-screen">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 to-transparent">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_30rem_at_50%_-10%,hsl(var(--primary)/.25),transparent)]" />
        <div className="container py-20 md:py-28 grid gap-10 md:grid-cols-[1.2fr_.8fr] items-center">
          <div>
            <span className="inline-flex items-center rounded-full border px-3 py-1 text-xs text-muted-foreground bg-background/60 backdrop-blur">Based in Jabalpur • 2+ years experience</span>
            <h1 className="mt-4 text-4xl md:text-6xl font-extrabold tracking-tight">
              Ritin Tiwari — Web Developer & Frontend Engineer
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              I build fast, accessible, SEO‑optimized web experiences with React.js and WordPress. I focus on clean UI, API integrations, performance, and scalable solutions tailored to user needs.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="mailto:hello.ritintiwari@gmail.com">
                <Button className="gap-2"><Mail className="size-4"/>Contact</Button>
              </a>
              <a href="tel:+916267017439">
                <Button variant="secondary" className="gap-2"><Phone className="size-4"/>Call</Button>
              </a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
                <Button variant="ghost" className="gap-2"><Linkedin className="size-4"/>LinkedIn</Button>
              </a>
              <a href="https://github.com/" target="_blank" rel="noreferrer">
                <Button variant="ghost" className="gap-2"><Github className="size-4"/>GitHub</Button>
              </a>
            </div>
          </div>
          <div className="rounded-2xl border bg-card p-6 shadow-sm">
            <h2 className="text-sm font-semibold tracking-wide text-muted-foreground">Quick Facts</h2>
            <ul className="mt-3 space-y-3 text-sm">
              <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 size-4 text-primary"/> Promoted to Mid‑Level Web Developer at Codeholic IT Services for consistent performance.</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 size-4 text-primary"/> Built reusable UI and optimized performance as React Developer Intern at Wooshelf.</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 size-4 text-primary"/> Strong with React, WordPress, SEO, and scalable front‑end architecture.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="container py-16 md:py-24">
        <h2 className="text-2xl md:text-3xl font-bold">Profile</h2>
        <p className="mt-4 max-w-3xl text-muted-foreground">
          I'm a passionate Web Developer with 2 years of experience building responsive websites and applications using React.js and WordPress. I focus on clean UI, API integration, performance, and scalable solutions tailored to user needs.
        </p>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="container py-16 md:py-24">
        <h2 className="text-2xl md:text-3xl font-bold">Work Experience</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <article className="rounded-xl border p-6 bg-card shadow-sm">
            <h3 className="text-lg font-semibold">Codeholic IT Services — Web Developer</h3>
            <p className="text-sm text-muted-foreground">Dec 2023 – Present • Jabalpur</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>Developed and deployed interactive web apps meeting client requirements.</li>
              <li>Collaborated with clients to resolve issues and design tailored solutions.</li>
              <li>Promoted from Junior to Mid‑Level for consistent performance and ownership.</li>
            </ul>
          </article>
          <article className="rounded-xl border p-6 bg-card shadow-sm">
            <h3 className="text-lg font-semibold">Wooshelf Pvt Ltd — React Developer Intern</h3>
            <p className="text-sm text-muted-foreground">Feb 2023 – Apr 2023 • Noida</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>Built reusable, user‑friendly UI components for a live production app.</li>
              <li>Optimized performance and strengthened understanding of component lifecycle and state.</li>
              <li>Learned Git best practices and React fundamentals.</li>
            </ul>
          </article>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="container py-16 md:py-24">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl md:text-3xl font-bold">Highlighted Projects</h2>
          <a className="text-sm text-primary hover:underline" href="#contact">Work with me <ChevronRight className="inline size-4"/></a>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <a key={p.title} href={p.href} target="_blank" rel="noreferrer" className="group rounded-xl border p-6 bg-card shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">{p.title}</h3>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="text-xs rounded-full border px-2 py-1 bg-background">{t}</span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="container py-16 md:py-24">
        <h2 className="text-2xl md:text-3xl font-bold">Skills</h2>
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {skills.map((s) => (
            <div key={s} className="rounded-md border bg-card px-3 py-2 text-sm text-center">{s}</div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="container py-16 md:py-24">
        <div className="rounded-2xl border bg-gradient-to-r from-primary/10 to-transparent p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold">Let's build something great</h2>
          <p className="mt-3 text-muted-foreground max-w-2xl">Available for freelance and full‑time opportunities. Reach out for React, WordPress, or front‑end projects.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="mailto:hello.ritintiwari@gmail.com"><Button className="gap-2"><Mail className="size-4"/>Email</Button></a>
            <a href="tel:+916267017439"><Button variant="secondary" className="gap-2"><Phone className="size-4"/>Call</Button></a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Button variant="ghost" className="gap-2"><Linkedin className="size-4"/>LinkedIn</Button></a>
            <a href="https://github.com/" target="_blank" rel="noreferrer"><Button variant="ghost" className="gap-2"><Github className="size-4"/>GitHub</Button></a>
          </div>
        </div>
      </section>

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </main>
  );
}
