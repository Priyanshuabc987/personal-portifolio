
import { Laptop, Smartphone, MessageSquare, Bot, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const services = [
  {
    title: "High-Performance Websites",
    icon: <Laptop className="h-8 w-8 text-primary" />,
    problem: "Slow, template-based sites that don't convert or rank on Google.",
    solution: "Custom Next.js architecture with sub-second load times and SEO-first code.",
    outcome: "Higher search rankings, better user retention, and professional authority.",
    price: "Starting at ₹15,000",
    features: ["Next.js & Tailwind CSS", "SEO Optimization", "Mobile Responsive", "Analytics Integration"]
  },
  {
    title: "Mobile App Development",
    icon: <Smartphone className="h-8 w-8 text-secondary" />,
    problem: "Needing a mobile presence but struggling with complex, expensive traditional dev.",
    solution: "Lightweight, fast React Native or PWA solutions tailored to your business logic.",
    outcome: "Direct customer engagement and seamless mobile workflows.",
    price: "Custom Pricing",
    features: ["iOS & Android Support", "Real-time Sync", "Push Notifications", "User Authentication"]
  },
  {
    title: "WhatsApp Automation",
    icon: <MessageSquare className="h-8 w-8 text-primary" />,
    problem: "Losing leads because of slow response times or manual data entry.",
    solution: "Custom bots that capture leads, answer FAQs, and sync with your CRM 24/7.",
    outcome: "10x faster response time and zero missed opportunities.",
    price: "Starting at ₹10,000",
    features: ["Lead Capture Bots", "Auto-Replies", "CRM Integration", "Broadcast Campaigns"]
  },
  {
    title: "AI Agents & Automation",
    icon: <Bot className="h-8 w-8 text-secondary" />,
    problem: "Repeating manual tasks that drain time and increase operational costs.",
    solution: "AI agents that handle support, data analysis, or content creation automatically.",
    outcome: "Save 20+ hours per week and reduce human error significantly.",
    price: "Custom Pricing",
    features: ["Custom GPT Models", "Workflow Automation", "Data Extraction", "AI Chatbots"]
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container px-4 md:px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold">Solutions That Drive Growth</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            I don't just write code. I solve business problems using modern technology.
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
                  <p className="text-xs font-bold text-primary uppercase">The Problem</p>
                  <p className="text-sm text-muted-foreground">{service.problem}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-bold text-secondary uppercase">The Result</p>
                  <p className="text-sm text-foreground font-medium">{service.outcome}</p>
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
                <Button className="w-full rounded-full group bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all">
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
