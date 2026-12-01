import { useState, useEffect } from "react";
import { X, Send, MapPin, CheckCircle2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import worldMap from "@/assets/world-map-bg.png";

export function EnquiryPopup() {
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    // Check if user has already seen the popup in this session
    const hasSeen = sessionStorage.getItem("enquiry_popup_seen");
    
    const handleScroll = () => {
      // Trigger after scrolling 600px
      if (window.scrollY > 600 && !hasSeen) {
        showPopup();
      }
    };

    const handleManualOpen = () => {
      setOpen(true);
    };

    const showPopup = () => {
      if (!sessionStorage.getItem("enquiry_popup_seen")) {
        setOpen(true);
        sessionStorage.setItem("enquiry_popup_seen", "true");
        window.removeEventListener("scroll", handleScroll);
      }
    };

    // Trigger on scroll
    window.addEventListener("scroll", handleScroll);
    
    // Trigger on page load after a short delay
    const timer = setTimeout(() => {
      if (!hasSeen) {
        showPopup();
      }
    }, 2000); // 2 seconds delay

    window.addEventListener("open-enquiry-popup", handleManualOpen);
    
    if (open) {
      document.body.classList.add("popup-open");
    } else {
      document.body.classList.remove("popup-open");
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("open-enquiry-popup", handleManualOpen);
      document.body.classList.remove("popup-open");
      clearTimeout(timer);
    };
  }, [open]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const city = formData.get("city");
    const target = formData.get("target");

    const payload = {
      name,
      email,
      phone,
      course: `City: ${city} | Target: ${target}`,
      source: "Scroll Popup"
    };

    try {
      const response = await fetch("/admin/inquiry_handler.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      if (result.success) {
        toast.success("Thank you! We will contact you soon.");
        setOpen(false);
      } else {
        toast.error(result.message || "Something went wrong.");
      }
    } catch (error) {
      toast.error("Failed to send inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-[900px] p-0 overflow-hidden border-none rounded-3xl sm:rounded-[2rem] max-h-[95vh] overflow-y-auto lg:overflow-visible">
        <div className="grid lg:grid-cols-[1fr_1.2fr] min-h-0 lg:min-h-[500px]">
          {/* Left Side - Info */}
          <div className="hidden lg:flex flex-col p-10 relative bg-[#e8f5e9] text-primary">
            <div 
              className="absolute inset-0 opacity-20 pointer-events-none mix-blend-multiply"
              style={{ 
                backgroundImage: `url(${worldMap})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            />
            
            <div className="relative z-10">
              <h3 className="text-2xl font-bold leading-tight">
                Your <span className="text-green-700">MBBS Abroad</span> Dream Starts Here!
              </h3>
              <p className="mt-3 text-sm font-medium text-primary/80">
                Confused About <span className="font-bold">MBBS Abroad?</span> Get Free 1-to-1 Guidance Now!
              </p>
              
              <div className="mt-6 flex flex-wrap gap-2">
                {["Top Universities", "Low Fees", "Complete Support"].map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-white/80 rounded-full text-[10px] font-bold uppercase tracking-wider border border-green-200">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-12 space-y-6">
                <div>
                  <h4 className="font-bold text-lg">Start Your MBBS Abroad Journey Today!</h4>
                  <p className="text-sm text-green-800/70">Get Expert Counselling for <span className="line-through">₹999</span> <span className="font-bold text-green-700">Free!</span></p>
                </div>

                <div className="space-y-4">
                  {[
                    { name: "Tbilisi State Medical University", loc: "Tbilisi, Georgia", students: "500+" },
                    { name: "Siberian State Medical University", loc: "Siberia, Russia", students: "Globally Recognized" }
                  ].map((uni) => (
                    <div key={uni.name} className="flex items-center gap-4 p-3 bg-white/60 rounded-2xl border border-white/50 shadow-sm">
                      <div className="size-10 rounded-lg bg-green-100 grid place-items-center shrink-0">
                        <MapPin className="size-5 text-green-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-sm truncate">{uni.name}</div>
                        <div className="text-[10px] text-muted-foreground">{uni.loc}</div>
                      </div>
                      <div className="flex items-center gap-1 px-2 py-1 bg-green-50 text-green-700 text-[10px] font-bold rounded-lg border border-green-100">
                        <CheckCircle2 className="size-3" /> {uni.students}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="p-6 md:p-10 bg-white relative">
            <DialogHeader className="text-left sm:text-left mb-6">
              <DialogTitle className="text-2xl md:text-3xl font-bold text-primary">Looking For MBBS Abroad!</DialogTitle>
              <p className="text-muted-foreground mt-1 text-sm">Fill in your details below.</p>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input id="name" name="name" placeholder="John Doe" required className="h-11 md:h-12 rounded-xl" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input id="email" name="email" type="email" placeholder="john@example.com" required className="h-11 md:h-12 rounded-xl" />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input id="phone" name="phone" type="tel" placeholder="+91" required className="h-11 md:h-12 rounded-xl" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city">Select City *</Label>
                  <Input id="city" name="city" placeholder="Your City" required className="h-11 md:h-12 rounded-xl" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="target">Select University *</Label>
                <select id="target" name="target" required className="flex h-11 md:h-12 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                  <option value="">Select university</option>
                  <option>Andijan State Medical University</option>
                  <option>Bukhara State Medical Institute</option>
                  <option>Fergana Medical Institute of Public Health</option>
                  <option>Georgia State Medical University</option>
                  <option>Gulistan State University</option>
                  <option>Namangan State University</option>
                  <option>Navoi State University Medical Faculty</option>
                  <option>Samarkand State Medical University</option>
                </select>
              </div>

              <Button type="submit" disabled={submitting} className="w-full h-14 text-lg font-bold bg-primary hover:bg-primary/90 text-white rounded-xl shadow-lg mt-4">
                {submitting ? "SUBMITTING..." : "SUBMIT NOW"}
              </Button>

              <p className="text-center text-[11px] text-muted-foreground mt-6 px-4">
                By submitting this form, you agree to our <span className="font-semibold text-primary underline cursor-pointer">Terms & Conditions</span>.
              </p>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
