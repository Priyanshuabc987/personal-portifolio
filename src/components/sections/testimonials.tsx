
"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import { PlaceHolderImages } from "@/app/lib/placeholder-images";

const reviews = [
  {
    name: "Sarah Jenkins",
    role: "CEO, NexaSystems",
    content: "Ascend Digital transformed our vision into a powerhouse product. The attention to detail and engineering expertise is unmatched.",
    imageId: "client-1"
  },
  {
    name: "Marcus Thorne",
    role: "Founder, LuxeEcom",
    content: "Our conversion rate tripled within two months of launch. They are not just developers; they are strategic growth partners.",
    imageId: "client-2"
  },
  {
    name: "Elena Rossi",
    role: "Direct of Ops, GlobalReach",
    content: "The futuristic UI they delivered set us apart from every competitor. Professional, timely, and truly world-class.",
    imageId: "client-3"
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="container px-4 md:px-6 relative">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold">Client Success Stories</h2>
          <div className="flex items-center justify-center gap-1">
            {[1, 2, 3, 4, 5].map(i => <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />)}
            <span className="ml-2 font-bold text-muted-foreground">5.0 average rating</span>
          </div>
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
                  <div className="h-12 w-12 rounded-full overflow-hidden relative">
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
