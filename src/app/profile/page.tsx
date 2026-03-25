
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Linkedin, Github, MessageCircle, ExternalLink, GraduationCap, Building2 } from "lucide-react";
import { PlaceHolderImages } from "@/app/lib/placeholder-images";

export default function ProfilePage() {
  return (
    <main className="min-h-screen pt-32 pb-24">
      <div className="container px-4 md:px-6">
        <div className="max-w-5xl mx-auto space-y-16">
          {/* Header */}
          <div className="flex flex-col md:flex-row gap-12 items-center md:items-start">
            <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-[3rem] overflow-hidden border-4 border-primary/20 shadow-2xl">
              <Image 
                src="https://picsum.photos/seed/priyanshu/400/400" 
                alt="Priyanshu Jayswal" 
                fill 
                className="object-cover"
                data-ai-hint="professional portrait"
              />
            </div>
            <div className="flex-1 space-y-6 text-center md:text-left">
              <div className="space-y-2">
                <Badge variant="secondary" className="bg-primary/10 text-primary font-bold px-4">FOUNDER @ PREPLINC</Badge>
                <h1 className="text-4xl md:text-6xl font-bold">Priyanshu Jayswal</h1>
                <p className="text-xl text-muted-foreground italic">"Architecting the digital future, one system at a time."</p>
              </div>
              
              <p className="text-lg leading-relaxed text-muted-foreground max-w-2xl">
                I am a technical lead and engineer graduating this year from a premier institute. As the founder of <strong>Preplinc</strong>, I lead a team of high-skill graduates dedicated to building premium web experiences and AI-driven automation systems.
              </p>

              <div className="flex flex-wrap justify-center md:justify-start gap-4">
                <Button size="lg" className="rounded-full bg-[#0077B5] hover:bg-[#0077B5]/90" asChild>
                  <a href="https://www.linkedin.com/in/priyanshu-jayswal-70613725a" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="mr-2 h-5 w-5" /> LinkedIn
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="rounded-full border-[#25D366] text-[#25D366] hover:bg-[#25D366]/10" asChild>
                  <a href="https://wa.me/917307134641" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-5 w-5" /> WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 rounded-[2rem] border bg-card/50 backdrop-blur-sm space-y-6">
              <div className="flex items-center gap-3 text-primary">
                <GraduationCap className="h-6 w-6" />
                <h3 className="text-2xl font-bold">Background</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex gap-4">
                  <div className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <p className="text-muted-foreground">Engineering Graduate from a top Technical Institute (2024).</p>
                </li>
                <li className="flex gap-4">
                  <div className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <p className="text-muted-foreground">Expertise in Next.js, AI/LLM Integration, and Cloud Architecture.</p>
                </li>
                <li className="flex gap-4">
                  <div className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <p className="text-muted-foreground">Proven track record of building tools that solve real-world scale issues.</p>
                </li>
              </ul>
            </div>

            <div className="p-8 rounded-[2rem] border bg-card/50 backdrop-blur-sm space-y-6">
              <div className="flex items-center gap-3 text-secondary">
                <Building2 className="h-6 w-6" />
                <h3 className="text-2xl font-bold">Preplinc Projects</h3>
              </div>
              <div className="space-y-4">
                <div className="group cursor-pointer">
                  <h4 className="font-bold flex items-center group-hover:text-primary transition-colors">
                    Automated Lead Gen Hub <ExternalLink className="ml-2 h-4 w-4 opacity-0 group-hover:opacity-100 transition-all" />
                  </h4>
                  <p className="text-sm text-muted-foreground">A multi-channel automation system for real estate scaling.</p>
                </div>
                <div className="group cursor-pointer">
                  <h4 className="font-bold flex items-center group-hover:text-primary transition-colors">
                    D2C Commerce Engine <ExternalLink className="ml-2 h-4 w-4 opacity-0 group-hover:opacity-100 transition-all" />
                  </h4>
                  <p className="text-sm text-muted-foreground">Headless Next.js storefront with integrated AI personalization.</p>
                </div>
                <div className="group cursor-pointer">
                  <h4 className="font-bold flex items-center group-hover:text-primary transition-colors">
                    WhatsApp AI Concierge <ExternalLink className="ml-2 h-4 w-4 opacity-0 group-hover:opacity-100 transition-all" />
                  </h4>
                  <p className="text-sm text-muted-foreground">Deeply integrated LLM bot handling 1000+ queries daily.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
