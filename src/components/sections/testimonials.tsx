
"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import { PlaceHolderImages } from "@/app/lib/placeholder-images";

const reviews = [
  {
    name: "Suresh",
    role: "Executive, Nexus Core Singapore",
    content: "He completely turned our digital presence around. We went from burning money on ads to getting daily organic B2B leads through our new high-speed site. Highly technical and result-driven.",
    imageId: "client-suresh"
  },
  {
    name: "Rajesh Kumar",
    role: "Founder, TechScale",
    content: "The WhatsApp automation system solved our biggest headache: manual query handling. Now, 100% of initial customer queries are solved instantly, even while I'm sleeping. Incredible ROI.",
    imageId: "client-rajesh"
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-background relative overflow-hidden w-full">
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="container px-4 md:px-6 relative mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold">What Clients Say</h2>
          <p className="text-muted-foreground">Practical feedback from real business owners and founders.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {reviews.map((rev, idx) => {
            const img = PlaceHolderImages.find(p => p.id === rev.imageId);
            return (
              <div key={idx} className="p-8 rounded-3xl border bg-card/50 backdrop-blur-sm relative hover:-translate-y-2 transition-transform duration-300">
                <div className="mb-6 flex gap-1">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />)}
                </div>
                <p className="text-lg leading-relaxed italic mb-8">"{rev.content}"</p>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full overflow-hidden relative border bg-muted">
                    <Image 
                      src={img?.imageUrl || ''} 
                      alt={rev.name} 
                      fill 
                      className="object-cover" 
                      data-ai-hint={img?.imageHint} 
                    />
                  </div>
                  <div>
                    <div className="font-bold">{rev.name}</div>
                    <div className="text-sm text-muted-foreground">{rev.role}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
