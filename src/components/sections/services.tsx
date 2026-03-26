
"use client";

import { Laptop, Smartphone, MessageSquare, Bot, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const services = [
  {
    title: "High-Performance Websites",
    icon: <Laptop className="h-8 w-8 text-primary" />,
    problem: "Slow, low-converting templates hurting your search rankings.",
    solution: "Custom Next.js systems engineered for sub-second speeds and global SEO.",
    outcome: "Increased organic traffic and 2x higher sales conversion.",
    price: "Starting at ₹10,000",
    features: ["Next.js & Tailwind", "Global SEO Ready", "Dynamic CMS", "Performance Audit"]
  },
  {
    title: "WhatsApp Automation",
    icon: <MessageSquare className="h-8 w-8 text-primary" />,
    problem: "Manual query handling causing slow response and lost leads.",
    solution: "End-to-end API automation with custom menus and 24/7 AI query solving.",
    outcome: "100% instant engagement with zero manual effort required.",
    price: "Starting at ₹5,000",
    features: ["Automated Menus", "Zero-Touch CRM", "Query AI Solving", "Broadcast Engines"]
  },
  {
    title: "Mobile App Development",
    icon: <Smartphone className="h-8 w-8 text-secondary" />,
    problem: "Complex logic needing a native-quality global mobile experience.",
    solution: "React Native or PWA solutions optimized for international markets.",
    outcome: "Direct customer retention and seamless mobile performance.",
    price: "Custom Quote",
    features: ["iOS & Android", "Push Notifications", "Cloud Integration", "Offline Mode"]
  },
  {
    title: "AI Business Agents",
    icon: <Bot className="h-8 w-8 text-secondary" />,
    problem: "Repetitive manual tasks wasting your engineering team's time.",
    solution: "Custom LLM agents that automate data analysis, support, and workflows.",
    outcome: "Save 20+ hours per week on business operations.",
    price: "Custom Quote",
    features: ["Bespoke LLMs", "Workflow Logic", "Auto-Extraction", "Voice Integration"]
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-muted/30 overflow-hidden w-full">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold">Global Tech Solutions</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We build modern digital infrastructure for startups and businesses worldwide.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <Card key={idx} className="relative flex flex-col overflow-hidden group hover:border-primary/50 transition-all duration-300 bg-card/50 backdrop-blur-sm shadow-xl">
              <CardHeader className="space-y-4">
                <div className="p-3 w-fit rounded-2xl bg-primary/5 border border-primary/10">
                  {service.icon}
                </div>
                <CardTitle className="text-xl font-bold">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 space-y-4">
                <div className="space-y-2">
                  <p className="text-xs font-bold text-primary uppercase tracking-tighter">The Problem</p>
                  <p className="text-sm text-muted-foreground leading-snug">{service.problem}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-bold text-secondary uppercase tracking-tighter">The Result</p>
                  <p className="text-sm text-foreground font-medium leading-snug">{service.outcome}</p>
                </div>
                <div className="pt-4 space-y-2">
                  {service.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-center text-xs font-medium">
                      <CheckCircle2 className="h-3 w-3 mr-2 text-primary" />
                      {feature}
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="flex flex-col items-start gap-4 pt-4 border-t border-border/50">
                <div className="text-lg font-bold text-primary">{service.price}</div>
                <Button className="w-full rounded-full group bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all" onClick={() => window.location.href='#contact'}>
                  Inquire Now
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
