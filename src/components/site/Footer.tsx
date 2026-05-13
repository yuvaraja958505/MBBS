import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Youtube, Mail, Phone, MapPin, GraduationCap } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="size-10 rounded-lg bg-gold grid place-items-center">
              <GraduationCap className="size-5 text-primary" />
            </div>
            <div>
              <div className="font-display font-bold">MBBS Admission</div>
              <div className="text-xs text-gold tracking-widest uppercase">Expert</div>
            </div>
          </div>
          <p className="text-sm text-primary-foreground/70 leading-relaxed">
            Trusted consultancy guiding students into top government medical universities abroad with
            transparent, end-to-end support.
          </p>
          <div className="flex gap-3 mt-5">
            {[Facebook, Instagram, Linkedin, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="size-9 rounded-full border border-white/20 grid place-items-center hover:bg-gold hover:text-primary hover:border-gold transition-colors">
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-4 text-gold">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {[
              { to: "/", label: "Home" },
              { to: "/about", label: "About Us" },
              { to: "/admission-process", label: "Admission Process" },
              { to: "/gallery", label: "Gallery" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-primary-foreground/75 hover:text-gold transition-colors">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4 text-gold">Universities & Exams</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/universities" className="text-primary-foreground/75 hover:text-gold">Top Universities</Link></li>
            <li><Link to="/exams/fmge-pattern" className="text-primary-foreground/75 hover:text-gold">FMGE Exam Pattern</Link></li>
            <li><Link to="/exams/nmat" className="text-primary-foreground/75 hover:text-gold">NMAT Exam</Link></li>
            <li><Link to="/exams/fmge" className="text-primary-foreground/75 hover:text-gold">FMGE Exam</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4 text-gold">Contact Info</h4>
          <ul className="space-y-3 text-sm text-primary-foreground/80">
            <li className="flex gap-3"><MapPin className="size-4 mt-0.5 text-gold shrink-0" />Office No. 204, Medical Tower, New Delhi, India</li>
            <li className="flex gap-3"><Phone className="size-4 mt-0.5 text-gold shrink-0" />+91 98765 43210</li>
            <li className="flex gap-3"><Mail className="size-4 mt-0.5 text-gold shrink-0" />info@mbbsexpert.com</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 text-xs text-primary-foreground/60 flex flex-col md:flex-row gap-2 justify-between">
          <p>© {new Date().getFullYear()} MBBS Admission Expert. All rights reserved.</p>
          <p>Crafted with care for future doctors.</p>
        </div>
      </div>
    </footer>
  );
}
