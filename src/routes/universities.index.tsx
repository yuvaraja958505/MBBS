import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Search, MapPin, Clock, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SiteLayout } from "@/components/site/Layout";

export const Route = createFileRoute("/universities/")({
  component: UniversitiesIndexPage,
});

function UniversitiesIndexPage() {
  const [universities, setUniversities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchUniversities = async () => {
      try {
        const response = await fetch("/admin/universities.php");
        const data = await response.json();
        if (data.success) {
          setUniversities(data.data);
        }
      } catch (error) {
        console.error("Failed to fetch universities", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUniversities();
  }, []);

  const filtered = universities.filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) || 
    u.country.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SiteLayout>
      <div className="pb-16 min-h-screen bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl font-black text-primary tracking-tight mb-4">
            Top Medical Universities
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore world-class government medical universities across the globe. 
            High-quality education with affordable fee structures.
          </p>
        </div>

        <div className="max-w-md mx-auto mb-16 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground size-5" />
          <Input 
            placeholder="Search by name or country..." 
            className="pl-12 h-14 rounded-2xl shadow-elegant border-none bg-white text-lg"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mb-4"></div>
            <p className="text-muted-foreground font-bold uppercase tracking-widest text-xs">Finding Universities...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl shadow-elegant">
            <p className="text-lg text-muted-foreground">No universities found matching your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((u) => (
              <Card key={u.id} className="overflow-hidden group border-0 shadow-elegant hover:-translate-y-2 transition-all duration-500 rounded-3xl flex flex-col h-full bg-white">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img 
                    src={u.image_url} 
                    alt={u.name} 
                    className="size-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-gold text-primary text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg shadow-gold/20">
                      {u.country}
                    </span>
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-primary mb-4 line-clamp-2 leading-tight min-h-[3.5rem]">
                    {u.name}
                  </h3>
                  
                  <div className="space-y-3 mb-8">
                    <div className="flex items-center gap-3 text-sm text-muted-foreground font-medium">
                      <MapPin className="size-4 text-gold" />
                      {u.country}
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground font-medium">
                      <Clock className="size-4 text-gold" />
                      {u.duration}
                    </div>
                  </div>

                  <div className="mt-auto pt-6 border-t border-gray-50 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Fee Package</p>
                      <p className="text-lg font-black text-primary">{u.fee}</p>
                    </div>
                    <Button asChild variant="gold" size="sm" className="rounded-xl font-bold h-11 px-5 shadow-gold/20">
                      <Link to="/universities/$uni" params={{ uni: u.slug || u.id.toString() }}>
                        Details <ArrowRight className="size-4 ml-2" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
      </div>
    </SiteLayout>
  );
}
