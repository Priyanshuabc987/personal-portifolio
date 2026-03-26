
"use client";

import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { PlaceHolderImages } from "@/app/lib/placeholder-images";
import { TrendingUp, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    id: 'project-nexus',
    title: "Nexus Core Singapore",
    category: "Web & SEO",
    problem: "A B2B IT service firm spending lakhs on ads with zero organic traffic or customer conversion.",
    solution: "Developed a high-quality modern web architecture focused on B2B conversion and deep technical SEO.",
    result: "Achieved consistent daily organic customer inquiries without spending a single rupee on ads.",
    metric: "100% Organic Growth"
  },
  {
    id: 'project-local',
    title: "Lead Capture System",
    category: "WhatsApp Automation",
    problem: "Business losing 40% of potential customers due to slow manual response times (4+ hours).",
    solution: "Built a custom WhatsApp bot that instantly shares menus and qualifies leads into Google Sheets.",
    result: "Response time dropped to 2 seconds. Automated lead qualification improved conversion by 25%.",
    metric: "Instant Lead Alerts"
  }
];

export function CaseStudies() {
  return (
    <section id="work" className="py-24 overflow-hidden bg-background w-full">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold">Practical Results</h2>
            <p className="text-muted-foreground text-lg max-w-xl">
              Delivering engineered solutions that save time and drive revenue. No templates, just code.
            </p>
          </div>
          <Button variant="link" className="text-primary font-bold group p-0 h-auto" asChild>
            <a href="#contact">
              Discuss your project <TrendingUp className="ml-2 h-4 w-4 group-hover:-translate-y-1 transition-transform" />
            </a>
          </Button>
        </div>

        <div className="space-y-24">
          {projects.map((project, idx) => {
            const img = PlaceHolderImages.find(p => p.id === project.id);
            return (
              <div key={idx} className={`flex flex-col gap-12 ${idx % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center`}>
                <div className="flex-1 space-y-8 w-full max-w-full overflow-hidden">
                  <div className="space-y-2">
                    <Badge variant="secondary" className="bg-secondary/10 text-secondary border-secondary/20 font-bold uppercase tracking-wider">
                      {project.category}
                    </Badge>
                    <h3 className="text-3xl md:text-4xl font-bold">{project.title}</h3>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-2">
                      <h4 className="font-bold text-primary flex items-center text-sm uppercase tracking-wider">
                        <span className="w-8 h-px bg-primary mr-2" /> The Problem
                      </h4>
                      <p className="text-muted-foreground leading-relaxed">{project.problem}</p>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-bold text-secondary flex items-center text-sm uppercase tracking-wider">
                        <span className="w-8 h-px bg-secondary mr-2" /> The Solution
                      </h4>
                      <p className="text-muted-foreground leading-relaxed">{project.solution}</p>
                    </div>
                    <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10 space-y-2">
                      <h4 className="font-bold text-foreground">The Result</h4>
                      <p className="text-foreground font-medium text-lg leading-relaxed">{project.result}</p>
                      <Badge className="mt-4 bg-primary text-primary-foreground px-4 py-1 text-sm font-bold rounded-full">
                        {project.metric}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="flex-1 relative group w-full max-w-[600px]">
                  <div className="aspect-[16/9] relative rounded-3xl overflow-hidden shadow-2xl border bg-muted z-10">
                    <Image 
                      src={img?.imageUrl || ''} 
                      alt={project.title} 
                      fill 
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      data-ai-hint={img?.imageHint}
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="bg-background/90 p-4 rounded-full shadow-2xl backdrop-blur-sm">
                        <ExternalLink className="h-8 w-8 text-primary" />
                      </div>
                    </div>
                  </div>
                  <div className="absolute -z-0 -bottom-4 -right-4 md:-bottom-6 md:-right-6 w-1/2 h-1/2 border border-primary/20 rounded-3xl pointer-events-none hidden sm:block" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
