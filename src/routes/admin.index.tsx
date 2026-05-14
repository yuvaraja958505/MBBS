import { createFileRoute, Link } from "@tanstack/react-router";
import { AdminLoginForm } from "@/components/admin/LoginForm";
import { GraduationCap, ShieldCheck, Globe2 } from "lucide-react";

export const Route = createFileRoute("/admin/")({
  head: () => ({
    title: "Admin Login | MBBS Admission Expert",
    meta: [
      { name: "description", content: "Secure administrative access for MBBS Admission Expert portal." },
    ],
  }),
  component: AdminLoginPage,
});

function AdminLoginPage() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden bg-[#f8f9fc]">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-gold/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
      
      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
        style={{ backgroundImage: "radial-gradient(#040464 0.5px, transparent 0.5px)", backgroundSize: "24px 24px" }} />

      <div className="relative z-10 w-full max-w-md px-4 py-12 flex flex-col items-center">
        {/* Logo Section */}
        <div className="flex items-center gap-2 mb-8 animate-fade-in">
          <div className="bg-primary p-2 rounded-xl shadow-elegant">
            <GraduationCap className="w-8 h-8 text-gold" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold text-primary leading-tight uppercase tracking-tighter">MBBS Admission</span>
            <span className="text-sm font-semibold text-gold leading-none uppercase tracking-widest">Expert</span>
          </div>
        </div>

        {/* Login Form */}
        <AdminLoginForm />

        {/* Footer Info */}
        <div className="mt-8 flex flex-wrap justify-center gap-6 text-muted-foreground text-sm animate-fade-in" style={{ animationDelay: "400ms" }}>
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-gold" />
            <span>Secure SSL</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Globe2 className="w-4 h-4 text-gold" />
            <span>Global Access</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
            <span>System Online</span>
          </div>
        </div>
        
        <p className="mt-12 text-xs text-muted-foreground/60 text-center uppercase tracking-widest flex flex-col gap-4 items-center">
          <Link to="/" className="text-gold hover:underline font-bold">← Back to Website</Link>
          <span>&copy; {new Date().getFullYear()} Global MBBS Gateway. All rights reserved.</span>
        </p>
      </div>
    </div>
  );
}
