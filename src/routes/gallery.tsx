import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/site/Layout";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — MBBS Admission Expert" },
      { name: "description", content: "Photos from our students' MBBS journey — campus life, classrooms, labs and graduation." },
    ],
  }),
  component: GalleryPage,
});

const items = [
  { src: g1, alt: "Students studying", h: "tall" },
  { src: g2, alt: "Lab work" },
  { src: g3, alt: "Graduation day" },
  { src: g4, alt: "Clinical training", h: "tall" },
  { src: g5, alt: "Classroom" },
  { src: g6, alt: "Travel ready" },
];

function GalleryPage() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="Gallery" title="Moments from our students" subtitle="A glimpse into life at our partner universities." />
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
            {items.map((it, i) => (
              <div key={i} className="mb-5 break-inside-avoid overflow-hidden rounded-2xl group relative shadow-sm hover:shadow-elegant transition-shadow">
                <img src={it.src} alt={it.alt} loading="lazy" className={`w-full object-cover group-hover:scale-110 transition-transform duration-700 ${it.h === "tall" ? "aspect-[3/4]" : "aspect-[4/3]"}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-5">
                  <p className="text-primary-foreground font-medium">{it.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
