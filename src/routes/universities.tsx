import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/site/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import uniRussia from "@/assets/uni-russia.jpg";
import uniKazakhstan from "@/assets/uni-kazakhstan.jpg";
import uniUzbekistan from "@/assets/uni-uzbekistan.jpg";
import uniGeorgia from "@/assets/uni-georgia.jpg";
import uniKyrgyzstan from "@/assets/uni-kyrgyzstan.jpg";

export const Route = createFileRoute("/universities")({
  head: () => ({
    meta: [
      { title: "Top Government Medical Universities Abroad — MBBS Admission Expert" },
      { name: "description", content: "Explore top government MBBS universities in Russia, Kazakhstan, Uzbekistan, Georgia and Kyrgyzstan." },
    ],
  }),
  component: UniPage,
});

const list = [
  { name: "Tver State Medical University", country: "Russia", duration: "6 Years", fee: "₹22 Lakhs (Total)", img: uniRussia, desc: "Established 1936, NMC approved with English-medium MBBS program." },
  { name: "Kazakh National Medical University", country: "Kazakhstan", duration: "5 Years", fee: "₹18 Lakhs (Total)", img: uniKazakhstan, desc: "One of Central Asia's top-ranked medical universities." },
  { name: "Tashkent Medical Academy", country: "Uzbekistan", duration: "6 Years", fee: "₹20 Lakhs (Total)", img: uniUzbekistan, desc: "WHO-listed government university with modern clinical exposure." },
  { name: "Tbilisi State Medical University", country: "Georgia", duration: "6 Years", fee: "₹28 Lakhs (Total)", img: uniGeorgia, desc: "European-standard medical education with global recognition." },
  { name: "Osh State Medical University", country: "Kyrgyzstan", duration: "5 Years", fee: "₹17 Lakhs (Total)", img: uniKyrgyzstan, desc: "Affordable government MBBS with high Indian student community." },
];

function UniPage() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="Universities" title="Top Government Medical Universities" subtitle="Hand-picked, NMC & WHO recognized universities with proven Indian student support." />
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {list.map((u) => (
            <Card key={u.name} className="overflow-hidden group border-0 shadow-sm hover:shadow-elegant transition-all duration-500">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={u.img} alt={u.name} loading="lazy" width={1024} height={768} className="size-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/85 to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-gold text-primary text-xs font-bold">{u.country}</span>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg text-primary">{u.name}</h3>
                <p className="text-sm text-muted-foreground mt-2">{u.desc}</p>
                <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div><div className="text-muted-foreground text-xs">Duration</div><div className="font-semibold">{u.duration}</div></div>
                  <div><div className="text-muted-foreground text-xs">Fee</div><div className="font-semibold">{u.fee}</div></div>
                </div>
                <Button asChild variant="gold" className="mt-6 w-full"><Link to="/contact">Apply Now <ArrowRight /></Link></Button>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
