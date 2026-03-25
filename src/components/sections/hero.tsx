
"use client";

import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { PlaceHolderImages } from "@/app/lib/placeholder-images";

export function Hero() {
  const partnerLogos = PlaceHolderImages.filter(img => img.id.startsWith('logo-'));

  const handleWhatsAppClick = () => {
    window.open("https://wa.me/1234567890?text=Hi, I saw your portfolio and want to discuss a project.", "_blank");
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-grid-pattern">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-background via-transparent to-background pointer-events-none z-10" />
      
      <div className="container relative z-20 px-4 md:px-6">
        <div className="flex flex-col items-center text-center space-y-8 max-w-4xl mx-auto">
          <Badge variant="outline" className="px-4 py-1.5 border-primary/50 bg-primary/10 text-primary-foreground">
            <Sparkles className="h-4 w-4 mr-2" />
            Built by an IIT Engineering Student
          </Badge>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1]">
            I build websites, automation systems, and <span className="text-gradient">AI agents</span> that help businesses grow.
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
            Helping startups, founders, and businesses scale using modern technology. No templates, just custom code designed to solve real business problems.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto px-8 h-14 text-base bg-primary hover:bg-primary/90 rounded-full group shadow-xl shadow-primary/20">
              Book a Free Strategy Call
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              onClick={handleWhatsAppClick}
              className="w-full sm:w-auto px-8 h-14 text-base rounded-full border-primary/20 hover:bg-primary/10 transition-colors"
            >
              <MessageCircle className="mr-2 h-5 w-5 text-[#25D366]" />
              Chat on WhatsApp
            </Button>
          </div>

          <div className="pt-12 flex flex-wrap justify-center gap-8 md:gap-16 opacity-40 grayscale hover:grayscale-0 transition-all">
            <p className="w-full text-sm font-medium text-muted-foreground mb-4">Trusted by builders at</p>
            {partnerLogos.map((logo) => (
              <div key={logo.id} className="h-6 w-20 relative">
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
