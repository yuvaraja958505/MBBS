import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo3.jpeg";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/admission-process", label: "Admission Process" },
  { to: "/gallery", label: "Gallery" },
];

const exams = [
  { to: "/exams/fmge-pattern", label: "FMGE Exam Pattern" },
  { to: "/exams/nmat", label: "NMAT Exam" },
  { to: "/exams/fmge", label: "FMGE Exam" },
];

// Universities are now fetched dynamically from the database

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [examOpen, setExamOpen] = useState(false);
  const [uniOpen, setUniOpen] = useState(false);
  const [dbUnis, setDbUnis] = useState<any[]>([]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    
    // Fetch universities to get brochure URLs
    const fetchUniversities = async () => {
      try {
        const response = await fetch("/admin/universities.php");
        const data = await response.json();
        if (data.success) {
          setDbUnis(data.data);
        }
      } catch (error) {
        console.error("Failed to fetch universities", error);
      }
    };
    fetchUniversities();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-background/95 backdrop-blur shadow-sm border-b" : "bg-background/80 backdrop-blur-sm"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 md:h-24 flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <img src={logo} alt="MBBS Admission Expert" className="h-14 md:h-20 w-auto" />
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.slice(0, 2).map((l) => (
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

          {/* Universities Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setUniOpen(true)}
            onMouseLeave={() => setUniOpen(false)}
          >
            <button className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-primary inline-flex items-center gap-1">
              Top Universities <ChevronDown className="size-4" />
            </button>
            {uniOpen && (
              <div className="absolute top-full left-0 pt-2 w-80">
                <div className="bg-card border rounded-lg shadow-elegant overflow-hidden animate-fade-in">
                  {dbUnis.slice(0, 10).map((u) => {
                    return (
                      <div key={u.id} className="flex items-center hover:bg-secondary transition-colors group">
                        <Link
                          to="/universities/$uni"
                          params={{ uni: u.slug || u.id.toString() }}
                          className="flex-1 px-4 py-3 text-sm group-hover:text-primary transition-colors"
                        >
                          {u.name}
                        </Link>
                        {u.pdf_url && (
                          <a 
                            href={u.pdf_url} 
                            target="_blank" 
                            rel="noreferrer"
                            className="px-3 py-3 text-gold hover:text-primary transition-colors border-l border-border/50"
                            title="Download Brochure"
                          >
                            <FileText className="size-4" />
                          </a>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {links.slice(2).map((l) => (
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
          <Button
            variant="gold"
            size="lg"
            onClick={() => window.dispatchEvent(new CustomEvent("open-enquiry-popup"))}
          >
            Apply Now
          </Button>
        </div>

        <button className="lg:hidden p-2" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t bg-background animate-fade-in">
          <div className="px-4 py-4 flex flex-col gap-1">
            {links.slice(0, 2).map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-md text-sm font-medium hover:bg-secondary"
              >
                {l.label}
              </Link>
            ))}

            <div className="px-3 pt-2 text-xs uppercase tracking-wider text-muted-foreground">Top Universities</div>
            {dbUnis.slice(0, 8).map((u) => {
              return (
                <div key={u.id} className="flex items-center hover:bg-secondary">
                  <Link
                    to="/universities/$uni"
                    params={{ uni: u.slug || u.id.toString() }}
                    onClick={() => setOpen(false)}
                    className="flex-1 px-3 py-2 text-sm transition-colors"
                  >
                    {u.name}
                  </Link>
                  {u.pdf_url && (
                    <a 
                      href={u.pdf_url} 
                      target="_blank" 
                      rel="noreferrer"
                      className="px-3 py-2 text-gold"
                    >
                      <FileText className="size-4" />
                    </a>
                  )}
                </div>
              );
            })}

            {links.slice(2).map((l) => (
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
            <Button
              variant="gold"
              className="mt-2"
              onClick={() => {
                setOpen(false);
                window.dispatchEvent(new CustomEvent("open-enquiry-popup"));
              }}
            >
              Apply Now
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
