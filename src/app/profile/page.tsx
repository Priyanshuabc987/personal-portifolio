
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PlaceHolderImages } from "@/app/lib/placeholder-images";
import { Linkedin, MessageCircle, ExternalLink, GraduationCap, Building2, Globe } from "lucide-react";

export default function ProfilePage() {
  const profileImg = PlaceHolderImages.find(img => img.id === 'priyanshu-profile');

  return (
    <main className="min-h-screen pt-32 pb-24 overflow-x-hidden w-full">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="max-w-5xl mx-auto space-y-16">
          {/* Header */}
          <div className="flex flex-col md:flex-row gap-12 items-center md:items-start">
            <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-[3rem] overflow-hidden border-4 border-primary/20 shadow-2xl flex-shrink-0 bg-muted">
              <Image 
                src={profileImg?.imageUrl || ''} 
                alt="Priyanshu Jayswal" 
                fill 
                className="object-cover"
                data-ai-hint={profileImg?.imageHint}
              />
            </div>
            <div className="flex-1 space-y-6 text-center md:text-left">
              <div className="space-y-2">
                <Badge variant="secondary" className="bg-primary/10 text-primary font-bold px-4">FOUNDER @ PREPLINC SYSTEMS</Badge>
                <h1 className="text-4xl md:text-6xl font-bold">Priyanshu Jayswal</h1>
                <p className="text-xl text-muted-foreground italic">"Engineering Graduate & Technical Lead building global-scale automation."</p>
              </div>
              
              <p className="text-lg leading-relaxed text-muted-foreground max-w-2xl">
                I am an <strong>engineering graduate</strong> and the founder of <strong>PrepLInc Systems</strong>. I lead a specialized team of top-tier graduates building premium web architectures, cross-platform mobile apps, and sophisticated AI-driven automation for global clients.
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
                <h3 className="text-2xl font-bold">Background & Platforms</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex gap-4">
                  <div className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <div>
                    <p className="font-bold">Founder of Preplinc</p>
                    <p className="text-muted-foreground text-sm">A premier career guidance platform for engineering students used by top students from IITs and NITs. It consistently ranks in the top search results on Google.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <p className="text-muted-foreground">Expertise in Distributed Systems, Next.js, and Autonomous LLM Agents.</p>
                </li>
                <li className="flex gap-4">
                  <div className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <p className="text-muted-foreground">Specialized in scaling businesses from zero to organic dominance.</p>
                </li>
              </ul>
            </div>

            <div className="p-8 rounded-[2rem] border bg-card/50 backdrop-blur-sm space-y-6">
              <div className="flex items-center gap-3 text-secondary">
                <Building2 className="h-6 w-6" />
                <h3 className="text-2xl font-bold">Core Capabilities</h3>
              </div>
              <div className="space-y-4">
                <div className="group">
                  <h4 className="font-bold flex items-center group-hover:text-primary transition-colors text-sm">
                    Global Web Architectures <ExternalLink className="ml-2 h-4 w-4 opacity-0 group-hover:opacity-100 transition-all" />
                  </h4>
                  <p className="text-xs text-muted-foreground">Building high-performance SEO-first platforms for startups in Singapore, USA, and UK.</p>
                </div>
                <div className="group">
                  <h4 className="font-bold flex items-center group-hover:text-primary transition-colors text-sm">
                    WhatsApp AI Infrastructure <ExternalLink className="ml-2 h-4 w-4 opacity-0 group-hover:opacity-100 transition-all" />
                  </h4>
                  <p className="text-xs text-muted-foreground">Automating 100% of customer queries, product orders, and instant menus.</p>
                </div>
                <div className="group">
                  <h4 className="font-bold flex items-center group-hover:text-primary transition-colors text-sm">
                    Business Autonomy Agents <ExternalLink className="ml-2 h-4 w-4 opacity-0 group-hover:opacity-100 transition-all" />
                  </h4>
                  <p className="text-xs text-muted-foreground">Bespoke LLM integrations that replace manual research and marketing tasks.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
