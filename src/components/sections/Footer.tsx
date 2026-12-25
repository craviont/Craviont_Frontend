import { Link } from "wouter";
import { Github, Linkedin } from "lucide-react";
import { XLogo } from "@/components/site/icons";
import { contact, navLinks, practices } from "@/content/site";

export default function Footer() {
  return (
    <footer className="footer t-security">
      <div className="wrap footer-grid">
        <div>
          <img src="/assets/logo-white.png" alt="Craviont" width={730} height={105} loading="lazy" />
          <p>Precision code. Exceptional design.</p>
          <div className="social">
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Craviont on LinkedIn"><Linkedin strokeWidth={1.6} /></a>
            <a href={contact.x} target="_blank" rel="noopener noreferrer" aria-label="Craviont on X"><XLogo /></a>
            <a href={contact.github} target="_blank" rel="noopener noreferrer" aria-label="Craviont on GitHub"><Github strokeWidth={1.6} /></a>
          </div>
        </div>
        <nav aria-label="Services">
          <h2>Services</h2>
          {practices.map((p) => <Link key={p.slug} href={`/services/${p.slug}`}>{p.short}</Link>)}
        </nav>
        <nav aria-label="Company">
          <h2>Company</h2>
          {navLinks.map((l) => <Link key={l.href} href={l.href}>{l.name}</Link>)}
          <Link href="/contact">Contact</Link>
        </nav>
        <div>
          <h2>Get in touch</h2>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <p>We reply within 24 hours.</p>
        </div>
      </div>
      <div className="wrap footer-end">
        <span>© {new Date().getFullYear()} CraviontTech. All rights reserved.</span>
        <span><Link href="/privacy-policy">Privacy policy</Link><Link href="/terms-conditions">Terms of service</Link></span>
      </div>
    </footer>
  );
}
