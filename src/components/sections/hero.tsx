"use client";

import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { PlaceHolderImages } from "@/app/lib/placeholder-images";

export function Hero() {
  const partnerLogos = PlaceHolderImages.filter(img => img.id.startsWith('logo-'));

  const handleWhatsAppClick = () => {
    window.open("https://wa.me/917307134641?text=Hi Priyanshu, I saw Preplinc Systems and want to discuss a project.", "_blank");
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-grid-pattern w-full">
      {/* Overlay to fade grid */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-background via-transparent to-background pointer-events-none z-10" />
      
      <div className="container relative z-20 px-4 md:px-6 mx-auto">
        <div className="flex flex-col items-center text-center space-y-8 max-w-4xl mx-auto">
          <Badge variant="outline" className="px-4 py-1.5 border-primary/50 bg-primary/10 text-primary-foreground animate-pulse-slow">
            <Sparkles className="h-4 w-4 mr-2" />
            Engineering Team led by IIT Graduates
          </Badge>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1]">
            I Architect <span className="text-gradient">Scalable Web Systems</span> & Global AI Automation.
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
            Helping founders in Bangalore, San Francisco, London, and worldwide scale with custom-coded Next.js systems, mobile apps, and WhatsApp AI automation.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto px-8 h-14 text-base bg-primary hover:bg-primary/90 rounded-full group shadow-xl shadow-primary/20" asChild>
              <a href="#contact">
                Book a Free Strategy Call
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              onClick={handleWhatsAppClick}
              className="w-full sm:w-auto px-8 h-14 text-base rounded-full border-primary/20 hover:bg-primary/10 transition-colors bg-background/50 backdrop-blur-sm"
            >
              <MessageCircle className="mr-2 h-5 w-5 text-[#25D366]" />
              Chat on WhatsApp
            </Button>
          </div>

          <div className="pt-12 w-full overflow-hidden">
            <p className="text-sm font-medium text-muted-foreground mb-8">Trusted by startups across global tech hubs</p>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-40 grayscale hover:grayscale-0 transition-all">
              {partnerLogos.map((logo) => (
                <div key={logo.id} className="h-6 w-24 relative flex-shrink-0">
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
      </div>
      
      {/* Background glow constrained within section */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[800px] aspect-square bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
}
