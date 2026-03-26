"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import { PlaceHolderImages } from "@/app/lib/placeholder-images";

const reviews = [
  {
    name: "Rajesh Kumar",
    role: "Founder, TechScale",
    content: "He built our WhatsApp lead bot in just 3 days. It's saved us hours of manual work and doubled our lead response speed.",
    imageId: "client-1"
  },
  {
    name: "Sarah Miller",
    role: "Marketing Head, D2C Hub",
    content: "The Next.js site he delivered is incredibly fast. Our conversion rates spiked immediately after launch. Highly recommended.",
    imageId: "client-2"
  },
  {
    name: "Arjun Singh",
    role: "Real Estate Agent",
    content: "Clean, professional, and understood our business logic perfectly. The automation systems he built are robust.",
    imageId: "client-3"
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-background relative overflow-hidden w-full">
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="container px-4 md:px-6 relative mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold">What Clients Say</h2>
          <p className="text-muted-foreground">Practical feedback from real business owners.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => {
            const img = PlaceHolderImages.find(p => p.id === rev.imageId);
            return (
              <div key={idx} className="p-8 rounded-3xl border bg-card/50 backdrop-blur-sm relative hover:-translate-y-2 transition-transform duration-300">
                <div className="mb-6 flex gap-1">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />)}
                </div>
                <p className="text-lg leading-relaxed italic mb-8">"{rev.content}"</p>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full overflow-hidden relative border">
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
