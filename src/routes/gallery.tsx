import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { useState, useEffect } from "react";
import { Loader2, Camera } from "lucide-react";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — MBBS Admission Expert" },
      { name: "description", content: "Photos from our students' MBBS journey — campus life, classrooms, labs and graduation." },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const response = await fetch("/admin/gallery.php");
        const data = await response.json();
        if (data.success) {
          setItems(data.data);
        }
      } catch (error) {
        console.error("Failed to fetch gallery:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchGallery();
  }, []);

  return (
    <SiteLayout>
      <section className="py-20 min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-black text-primary tracking-tight mb-4">
              Student <span className="text-gold italic">Gallery</span>
            </h1>
            <div className="h-1.5 w-20 bg-gold mx-auto rounded-full mb-6" />
            <p className="text-muted-foreground max-w-2xl mx-auto font-medium">
              Explore the journey of our students through these captured moments at top medical universities worldwide.
            </p>
          </div>
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="w-10 h-10 animate-spin text-gold" />
              <p className="text-muted-foreground mt-4 font-medium italic">Capturing memories...</p>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gold/20">
              <Camera className="w-12 h-12 mx-auto text-gold/30 mb-4" />
              <p className="text-muted-foreground font-medium">Our student gallery is currently being curated.</p>
            </div>
          ) : (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance] animate-fade-in">
              {items.map((it, i) => (
                <div key={it.id || i} className="mb-6 break-inside-avoid overflow-hidden rounded-3xl group relative shadow-md hover:shadow-2xl transition-all duration-500 bg-white border border-gold/5">
                  <div className="relative overflow-hidden">
                    <img 
                      src={it.image_url} 
                      alt={it.title} 
                      loading="lazy" 
                      className={`w-full object-cover transition-transform duration-1000 group-hover:scale-110 ${i % 3 === 1 ? 'aspect-[3/4]' : 'aspect-[4/3]'}`} 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6">
                      <span className="text-[10px] font-bold text-gold uppercase tracking-[0.2em] mb-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                        {it.category}
                      </span>
                      <p className="text-white font-bold text-lg leading-tight transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                        {it.title}
                      </p>
                    </div>
                    {/* Category badge for non-hover state */}
                    <div className="absolute top-4 right-4 group-hover:opacity-0 transition-opacity duration-300">
                      <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-[9px] font-black text-primary border border-gold/20 shadow-sm uppercase tracking-widest">
                        {it.category}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}
