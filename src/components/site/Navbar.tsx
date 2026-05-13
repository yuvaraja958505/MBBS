import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/universities", label: "Top Universities" },
  { to: "/admission-process", label: "Admission Process" },
  { to: "/gallery", label: "Gallery" },
];

const exams = [
  { to: "/exams/fmge-pattern", label: "FMGE Exam Pattern" },
  { to: "/exams/nmat", label: "NMAT Exam" },
  { to: "/exams/fmge", label: "FMGE Exam" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [examOpen, setExamOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/95 backdrop-blur shadow-sm border-b" : "bg-background/80 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="size-10 rounded-lg bg-hero-gradient grid place-items-center shadow-elegant">
            <GraduationCap className="size-5 text-gold" />
          </div>
          <div className="leading-tight">
            <div className="font-display font-bold text-primary text-base md:text-lg">MBBS Admission</div>
            <div className="text-[10px] md:text-xs text-gold font-semibold tracking-widest uppercase">Expert</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors rounded-md"
              activeProps={{ className: "px-3 py-2 text-sm font-semibold text-primary rounded-md" }}
              activeOptions={{ exact: true }}
            >
              {l.label}
            </Link>
          ))}
          <div
            className="relative"
            onMouseEnter={() => setExamOpen(true)}
            onMouseLeave={() => setExamOpen(false)}
          >
            <button className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-primary inline-flex items-center gap-1">
              Exams <ChevronDown className="size-4" />
            </button>
            {examOpen && (
              <div className="absolute top-full left-0 pt-2 w-60">
                <div className="bg-card border rounded-lg shadow-elegant overflow-hidden animate-fade-in">
                  {exams.map((e) => (
                    <Link
                      key={e.to}
                      to={e.to}
                      className="block px-4 py-3 text-sm hover:bg-secondary hover:text-primary transition-colors"
                    >
                      {e.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          <Link
            to="/contact"
            className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-primary"
            activeProps={{ className: "px-3 py-2 text-sm font-semibold text-primary" }}
          >
            Contact
          </Link>
        </nav>

        <div className="hidden lg:block">
          <Button asChild variant="gold" size="lg">
            <Link to="/contact">Apply Now</Link>
          </Button>
        </div>

        <button className="lg:hidden p-2" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t bg-background animate-fade-in">
          <div className="px-4 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-md text-sm font-medium hover:bg-secondary"
              >
                {l.label}
              </Link>
            ))}
            <div className="px-3 pt-2 text-xs uppercase tracking-wider text-muted-foreground">Exams</div>
            {exams.map((e) => (
              <Link
                key={e.to}
                to={e.to}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-md text-sm hover:bg-secondary"
              >
                {e.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="px-3 py-2.5 rounded-md text-sm font-medium hover:bg-secondary"
            >
              Contact
            </Link>
            <Button asChild variant="gold" className="mt-2">
              <Link to="/contact" onClick={() => setOpen(false)}>Apply Now</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
