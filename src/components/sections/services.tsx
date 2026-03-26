"use client";

import { Laptop, Smartphone, MessageSquare, Bot, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const services = [
  {
    title: "High-Performance Websites",
    icon: <Laptop className="h-8 w-8 text-primary" />,
    problem: "Slow templates causing high bounce rates and poor search rankings.",
    solution: "Custom-coded Next.js architectures built for sub-500ms speeds and global SEO.",
    outcome: "Rank higher on Google and convert visitors into loyal customers.",
    price: "Starting at ₹10,000",
    features: ["Global SEO Optimization", "Next.js & Tailwind", "Custom CMS", "Performance Audit"]
  },
  {
    title: "WhatsApp Automation",
    icon: <MessageSquare className="h-8 w-8 text-primary" />,
    problem: "Losing customers due to slow replies. Manual query handling is inefficient.",
    solution: "Instant 24/7 AI-driven automated menus and query solving directly inside WhatsApp.",
    outcome: "Instantly capture leads, solve queries, and take orders without manual effort.",
    price: "Starting at ₹5,000",
    features: ["Instant Query Solving", "Automated Product Menus", "Lead Capture Sync", "24/7 Availability"]
  },
  {
    title: "AI Business Automation",
    icon: <Bot className="h-8 w-8 text-secondary" />,
    problem: "Repetitive manual tasks wasting your time and slowing business efficiency.",
    solution: "Bespoke systems that automate research, sales, marketing, and social media tasks.",
    outcome: "A self-handling system that makes you free and your business highly efficient.",
    price: "Custom Quote",
    features: ["Research Automation", "Automated Sales Outreach", "Social Media Agents", "Autonomy Logic"]
  },
  {
    title: "Mobile App Development",
    icon: <Smartphone className="h-8 w-8 text-secondary" />,
    problem: "Need for a complex global mobile presence with native performance.",
    solution: "High-quality React Native or PWA solutions for iOS and Android.",
    outcome: "Provide a seamless mobile experience that keeps your users engaged 24/7.",
    price: "Custom Quote",
    features: ["iOS & Android", "Cloud Integration", "Offline Sync", "Push Notifications"]
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-muted/30 overflow-hidden w-full">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold">What We Offer</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Specialized engineering solutions to automate your growth and make your business free.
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
