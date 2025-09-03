import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Mail, Phone, Github, Linkedin, MapPin } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <a href="#home" className="flex items-center gap-2 font-extrabold tracking-tight text-lg">
          <span className="inline-block h-6 w-6 rounded-sm bg-primary" />
          <span>Ritin Tiwari</span>
        </a>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a className="hover:text-primary transition-colors" href="#about">About</a>
          <a className="hover:text-primary transition-colors" href="#experience">Experience</a>
          <a className="hover:text-primary transition-colors" href="#projects">Projects</a>
          <a className="hover:text-primary transition-colors" href="#skills">Skills</a>
          <a className="hover:text-primary transition-colors" href="#contact">Contact</a>
        </nav>
        <div className="hidden md:flex items-center gap-2">
          <a href="mailto:hello.ritintiwari@gmail.com" className="hidden sm:flex">
            <Button variant="secondary" className="gap-2"><Mail className="size-4"/>Email</Button>
          </a>
          <a href="tel:+916267017439" className="hidden lg:flex">
            <Button variant="ghost" className="gap-2"><Phone className="size-4"/>Call</Button>
          </a>
        </div>
        <div className="md:hidden flex items-center gap-2">
          <a aria-label="LinkedIn" href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="hover:text-primary"><Linkedin className="size-5"/></a>
          <a aria-label="GitHub" href="https://github.com/" target="_blank" rel="noreferrer" className="hover:text-primary"><Github className="size-5"/></a>
        </div>
      </div>
    </header>
  );
}
