import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { 
  Globe, Clock, DollarSign, ShieldCheck, 
  GraduationCap, Download, MapPin, 
  ArrowLeft, CheckCircle2, Building2, Users
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SiteLayout } from "@/components/site/Layout";
import { toast } from "sonner";

export const Route = createFileRoute("/universities/$uni")({
  component: UniversityDetailPage,
});

function UniversityDetailPage() {
  const { uni: uniId } = Route.useParams();
  const [university, setUniversity] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUniversity = async () => {
      try {
        const response = await fetch("/admin/universities.php");
        const data = await response.json();
        if (data.success) {
          const uni = data.data.find((u: any) => u.slug === uniId || u.id.toString() === uniId);
          if (uni) {
            setUniversity(uni);
          } else {
            toast.error("University not found");
          }
        }
      } catch (error) {
        toast.error("Failed to load university details");
      } finally {
        setLoading(false);
      }
    };
    fetchUniversity();
  }, [uniId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!university) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold">University Not Found</h1>
        <Button asChild>
          <Link to="/">Go Back Home</Link>
        </Button>
      </div>
    );
  }

  return (
    <SiteLayout>
      <div className="pb-16 min-h-screen bg-gray-50/50">
      {/* Hero Section */}
      <div className="relative h-[400px] md:h-[500px] overflow-hidden">
        <img 
          src={university.image_url} 
          alt={university.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute bottom-0 inset-x-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
            <Link 
              to="/" 
              className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors gap-2 text-sm font-medium"
            >
              <ArrowLeft className="size-4" /> Back to Home
            </Link>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 bg-gold text-primary text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg shadow-gold/20">
                    {university.country}
                  </span>
                  {university.is_nmc_approved && (
                    <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest rounded-full border border-white/20">
                      NMC Approved
                    </span>
                  )}
                </div>
                <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight max-w-3xl">
                  {university.name}
                </h1>
                <div className="flex flex-wrap items-center gap-6 mt-6 text-white/90">
                  <div className="flex items-center gap-2">
                    <MapPin className="size-5 text-gold" />
                    <span className="font-medium">{university.country}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="size-5 text-gold" />
                    <span className="font-medium">{university.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Building2 className="size-5 text-gold" />
                    <span className="font-medium">{university.ranking}</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 text-white">
                  <p className="text-white/60 text-xs font-bold uppercase tracking-widest mb-1">Total Fee Package</p>
                  <p className="text-2xl font-black text-gold">{university.fee}</p>
                </div>
                <Button 
                  size="lg" 
                  variant="gold" 
                  className="rounded-xl font-bold shadow-xl shadow-gold/20 h-14"
                  onClick={() => window.dispatchEvent(new CustomEvent("open-enquiry-popup"))}
                >
                  Apply Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Content */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="border-none shadow-elegant rounded-3xl overflow-hidden">
              <CardContent className="p-8 md:p-10">
                <h2 className="text-2xl font-bold text-primary mb-6 flex items-center gap-3">
                  <GraduationCap className="size-7 text-gold" />
                  About the University
                </h2>
                <div className="prose prose-blue max-w-none text-muted-foreground leading-relaxed whitespace-pre-wrap">
                  {university.description || "Information about this university is being updated. Please contact us for more details."}
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-none shadow-elegant rounded-3xl bg-primary text-white overflow-hidden">
                <CardContent className="p-8">
                  <Users className="size-10 text-gold mb-4" />
                  <h3 className="text-xl font-bold mb-2">Student Community</h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    Join over {university.students || "thousands of"} students pursuing their medical dreams. 
                    The university offers a diverse and multicultural environment.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-none shadow-elegant rounded-3xl bg-gold text-primary overflow-hidden">
                <CardContent className="p-8">
                  <CheckCircle2 className="size-10 text-primary mb-4" />
                  <h3 className="text-xl font-bold mb-2">Accreditation</h3>
                  <p className="text-primary/70 text-sm leading-relaxed">
                    Fully recognized by the Ministry of Health and Education. 
                    {university.is_nmc_approved && " Accredited by NMC, WHO, and other international medical councils."}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Right Column: Sidebar */}
          <div className="space-y-6">
            <Card className="border-none shadow-elegant rounded-3xl overflow-hidden sticky top-24">
              <CardContent className="p-8">
                <h3 className="text-lg font-bold text-primary mb-6">Quick Actions</h3>
                <div className="space-y-4">
                  {university.pdf_url ? (
                    <Button 
                      asChild 
                      className="w-full h-14 rounded-xl font-bold flex items-center gap-2 shadow-sm"
                    >
                      <a href={university.pdf_url} target="_blank" rel="noreferrer">
                        <Download className="size-5" /> Download Brochure
                      </a>
                    </Button>
                  ) : (
                    <Button 
                      disabled
                      className="w-full h-14 rounded-xl font-bold flex items-center gap-2 opacity-50"
                    >
                      <Download className="size-5" /> Brochure Unavailable
                    </Button>
                  )}
                  
                  <Button 
                    variant="outline" 
                    className="w-full h-14 rounded-xl font-bold border-gold/20 text-primary hover:bg-gold/5"
                    onClick={() => window.dispatchEvent(new CustomEvent("open-enquiry-popup"))}
                  >
                    Request Callback
                  </Button>
                </div>

                <hr className="my-8 border-gray-100" />

                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="size-12 rounded-2xl bg-gold/10 flex items-center justify-center">
                      <Clock className="size-6 text-gold" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Course Duration</p>
                      <p className="font-bold text-primary">{university.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="size-12 rounded-2xl bg-gold/10 flex items-center justify-center">
                      <DollarSign className="size-6 text-gold" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Fees</p>
                      <p className="font-bold text-primary">{university.fee}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="size-12 rounded-2xl bg-gold/10 flex items-center justify-center">
                      <Building2 className="size-6 text-gold" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Global Ranking</p>
                      <p className="font-bold text-primary">{university.ranking}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      </div>
    </SiteLayout>
  );
}
