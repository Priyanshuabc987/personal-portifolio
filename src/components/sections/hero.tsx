
"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { PlaceHolderImages } from "@/app/lib/placeholder-images";

export function Hero() {
  const partnerLogos = PlaceHolderImages.filter(img => img.id.startsWith('logo-'));

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-grid-pattern">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-background via-transparent to-background pointer-events-none z-10" />
      
      <div className="container relative z-20 px-4 md:px-6">
        <div className="flex flex-col items-center text-center space-y-8 max-w-4xl mx-auto">
          <Badge variant="outline" className="px-4 py-1.5 border-primary/50 bg-primary/10 text-primary-foreground animate-pulse-slow">
            <Sparkles className="h-4 w-4 mr-2" />
            Limited Slots: 2/5 available for March
          </Badge>
          
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold tracking-tight leading-[1.1]">
            Ascending Your <br />
            <span className="text-gradient">Digital Vision</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
            High-ticket tech solutions for SaaS, E-commerce, and Luxury Brands. Engineered by IIT alumni to transform complex problems into elite digital experiences.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto px-8 h-14 text-base bg-primary hover:bg-primary/90 rounded-full group shadow-xl shadow-primary/20">
              Get Started
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto px-8 h-14 text-base rounded-full border-primary/20 hover:bg-primary/10 transition-colors">
              View Portfolio
            </Button>
          </div>

          <div className="pt-12 flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all">
            {partnerLogos.map((logo) => (
              <div key={logo.id} className="h-8 w-24 relative">
                <Image 
                  src={logo.imageUrl} 
                  alt={logo.description} 
                  fill 
                  className="object-contain"
                  data-ai-hint={logo.imageHint}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[150%] aspect-square bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
}
