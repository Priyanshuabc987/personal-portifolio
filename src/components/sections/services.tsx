
import { Rocket, ShoppingBag, Store, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const services = [
  {
    title: "SaaS Scale-up",
    icon: <Rocket className="h-8 w-8 text-primary" />,
    description: "Architecting high-performance dashboards and scalable cloud infrastructures.",
    price: "Starting at $4,999",
    features: ["Custom React/Next.js Dashboards", "API Integration & Optimization", "AWS/GCP Architecture", "User Retention UI/UX"],
    niche: "For Tech Startups"
  },
  {
    title: "Elite E-commerce",
    icon: <ShoppingBag className="h-8 w-8 text-secondary" />,
    description: "Premium shopping experiences optimized for maximum conversion and ultra-fast loading.",
    price: "Starting at $3,499",
    features: ["Headless Commerce Setup", "High-Converting Checkout Flow", "Inventory Automation", "Personalized Product UX"],
    niche: "For Luxury Brands"
  },
  {
    title: "Local Authority",
    icon: <Store className="h-8 w-8 text-primary" />,
    description: "Dominating local markets with premium web presence and integrated lead gen.",
    price: "Starting at $2,499",
    features: ["SEO Dominance Strategy", "Automated Booking Systems", "Reputation Management", "Conversion-Ready Landing Pages"],
    niche: "For High-End Professionals"
  }
];

export function Services() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container px-4 md:px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold">Specialized Solutions</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We don't do 'general'. We specialize in high-impact results for specific industries.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <Card key={idx} className="relative overflow-hidden group hover:border-primary/50 transition-all duration-300 bg-card/50 backdrop-blur-sm shadow-xl">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                {service.icon}
              </div>
              <CardHeader className="space-y-4">
                <div className="p-3 w-fit rounded-2xl bg-primary/5 border border-primary/10">
                  {service.icon}
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-bold uppercase tracking-widest text-primary/70">{service.niche}</span>
                  <CardTitle className="text-2xl font-bold">{service.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-muted-foreground">{service.description}</p>
                <div className="space-y-3">
                  {service.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-center text-sm font-medium">
                      <CheckCircle2 className="h-4 w-4 mr-2 text-secondary" />
                      {feature}
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="flex flex-col items-start gap-4 pt-4 border-t border-border/50">
                <div className="text-xl font-bold">{service.price}</div>
                <Button className="w-full rounded-full group">
                  Inquire Now
                  <Rocket className="ml-2 h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
