
"use client";

import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/app/lib/placeholder-images";
import { TrendingUp, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    id: 'project-saas',
    title: "Vortex Analytics",
    category: "SaaS",
    problem: "Outdated dashboard causing 45% churn rate in the first 30 days.",
    solution: "Rebuilt with Next.js & real-time WebSockets for zero-latency data visualization.",
    result: "Reduced churn by 60% and increased average session duration by 3x.",
    metric: "60% Churn Reduction"
  },
  {
    id: 'project-ecommerce',
    title: "Lumiere Jewelry",
    category: "E-commerce",
    problem: "Mobile conversion rates stagnant at 0.8% due to slow performance.",
    solution: "Implemented a headless Shopify architecture with image optimization & edge caching.",
    result: "Mobile conversion spiked to 3.4%. Annual revenue increased by $1.2M.",
    metric: "425% Conversion Lift"
  }
];

export function CaseStudies() {
  return (
    <section className="py-24 overflow-hidden">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold">Case Studies</h2>
            <p className="text-muted-foreground text-lg max-w-xl">
              We focus on one thing: ROI. Here's how we've moved the needle for high-ticket clients.
            </p>
          </div>
          <Button variant="link" className="text-primary font-bold group">
            See all projects <TrendingUp className="ml-2 h-4 w-4 group-hover:-translate-y-1" />
          </Button>
        </div>

        <div className="space-y-24">
          {projects.map((project, idx) => {
            const img = PlaceHolderImages.find(p => p.id === project.id);
            return (
              <div key={idx} className={`flex flex-col gap-12 ${idx % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
                <div className="flex-1 space-y-8">
                  <div className="space-y-2">
                    <Badge variant="secondary" className="bg-secondary/10 text-secondary border-secondary/20 font-bold uppercase tracking-wider">
                      {project.category}
                    </Badge>
                    <h3 className="text-3xl md:text-4xl font-bold">{project.title}</h3>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-2">
                      <h4 className="font-bold text-primary flex items-center">
                        <span className="w-8 h-px bg-primary mr-2" /> The Problem
                      </h4>
                      <p className="text-muted-foreground leading-relaxed">{project.problem}</p>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-bold text-secondary flex items-center">
                        <span className="w-8 h-px bg-secondary mr-2" /> The Solution
                      </h4>
                      <p className="text-muted-foreground leading-relaxed">{project.solution}</p>
                    </div>
                    <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10 space-y-2">
                      <h4 className="font-bold text-foreground flex items-center">
                         The Result
                      </h4>
                      <p className="text-foreground font-medium text-lg leading-relaxed">{project.result}</p>
                      <Badge className="mt-4 bg-primary text-primary-foreground px-4 py-1 text-sm font-bold rounded-full">
                        {project.metric}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="flex-1 relative group cursor-pointer">
                  <div className="aspect-[4/3] relative rounded-3xl overflow-hidden shadow-2xl">
                    <Image 
                      src={img?.imageUrl || ''} 
                      alt={project.title} 
                      fill 
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      data-ai-hint={img?.imageHint}
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="bg-background/90 p-4 rounded-full shadow-2xl backdrop-blur-sm">
                        <PlayCircle className="h-12 w-12 text-primary fill-current" />
                      </div>
                      <span className="absolute bottom-8 text-white font-bold tracking-widest uppercase text-sm">See it in action</span>
                    </div>
                  </div>
                  <div className="absolute -z-10 -bottom-6 -right-6 w-full h-full border border-primary/20 rounded-3xl" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
