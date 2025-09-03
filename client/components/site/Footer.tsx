import { Github, Linkedin, Mail, Phone, MapPin, Globe } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container py-10 grid gap-6 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-semibold">Ritin Tiwari</h3>
          <p className="text-muted-foreground mt-2">Web Developer • Frontend Developer</p>
          <p className="text-muted-foreground mt-2 flex items-center gap-2"><MapPin className="size-4"/>Jabalpur, India</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2"><Mail className="size-4"/><a className="hover:text-primary" href="mailto:hello.ritintiwari@gmail.com">hello.ritintiwari@gmail.com</a></li>
            <li className="flex items-center gap-2"><Phone className="size-4"/><a className="hover:text-primary" href="tel:+916267017439">+91 6267017439</a></li>
            <li className="flex items-center gap-2"><Globe className="size-4"/><a className="hover:text-primary" href="https://ritintiwari.vercel.app" target="_blank" rel="noreferrer">ritintiwari.vercel.app</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3">Social</h4>
          <div className="flex items-center gap-4">
            <a aria-label="LinkedIn" className="hover:text-primary" href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin className="size-5"/></a>
            <a aria-label="GitHub" className="hover:text-primary" href="https://github.com/" target="_blank" rel="noreferrer"><Github className="size-5"/></a>
          </div>
        </div>
      </div>
      <div className="border-t py-6 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} Ritin Tiwari. All rights reserved.</div>
    </footer>
  );
}
