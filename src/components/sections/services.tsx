
"use client";

import { Laptop, Smartphone, MessageSquare, Bot, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const services = [
  {
    title: "High-Performance Websites",
    icon: <Laptop className="h-8 w-8 text-primary" />,
    problem: "Slow, generic sites that fail to convert high-intent traffic.",
    solution: "Custom-coded Next.js architectures built for sub-second speeds and SEO dominance.",
    outcome: "Increased authority and 2x higher conversion rates.",
    price: "Starting at ₹10,000",
    features: ["Next.js & Tailwind", "SEO Optimized", "CMS Integration", "Analytics"]
  },
  {
    title: "WhatsApp Automation",
    icon: <MessageSquare className="h-8 w-8 text-primary" />,
    problem: "Losing 40%+ leads due to slow manual response times.",
    solution: "Custom WhatsApp API bots that qualify leads and answer FAQs 24/7.",
    outcome: "Instant engagement and zero missed opportunities.",
    price: "Starting at ₹5,000",
    features: ["CRM Integration", "Auto-Qualification", "Broadcasts", "API Support"]
  },
  {
    title: "Mobile App Development",
    icon: <Smartphone className="h-8 w-8 text-secondary" />,
    problem: "Complex business logic requiring a native mobile experience.",
    solution: "Native-quality React Native or PWA solutions tailored to your workflows.",
    outcome: "Seamless mobile operations and direct customer retention.",
    price: "Custom Quote",
    features: ["iOS & Android", "Push Notifications", "Offline Mode", "Cloud Sync"]
  },
  {
    title: "AI Business Agents",
    icon: <Bot className="h-8 w-8 text-secondary" />,
    problem: "Repetitive manual tasks draining your team's energy.",
    solution: "Custom LLM-powered agents that handle data, support, and scheduling.",
    outcome: "Save 20+ hours per week per department.",
    price: "Custom Quote",
    features: ["Custom GPTs", "Workflow Automation", "Data Extraction", "Voice AI"]
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container px-4 md:px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold">Engineered Solutions</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We don't just build features; we build assets that generate revenue.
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
