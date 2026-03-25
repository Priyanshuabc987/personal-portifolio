
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Calendar, Mail, MessageSquare, Zap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function ContactForm() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Message Sent!",
        description: "We'll get back to you within 24 hours.",
      });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-muted/20">
      <div className="container px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="outline" className="text-secondary border-secondary/30 bg-secondary/5 font-bold px-4 py-1">
                CONTACT US
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold">Secure Your <span className="text-gradient">Growth Slot</span></h2>
              <p className="text-muted-foreground text-lg leading-relaxed max-w-lg">
                We only take on 5 high-ticket projects per month to ensure elite quality. Reach out today to see if we're a match for your vision.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 rounded-2xl border bg-card/30 backdrop-blur-sm">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <Calendar className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-bold">Book a Strategy Call</div>
                  <div className="text-sm text-muted-foreground">Free 15-min discovery audit</div>
                </div>
                <Button variant="outline" className="ml-auto rounded-full text-xs">Book Now</Button>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl border bg-card/30 backdrop-blur-sm">
                <div className="h-12 w-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary">
                  <Zap className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-bold">Lead Magnet</div>
                  <div className="text-sm text-muted-foreground">Download our 2024 Conversion Blueprint</div>
                </div>
                <Button variant="outline" className="ml-auto rounded-full text-xs">Download</Button>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-8 md:p-10 rounded-[2.5rem] border bg-card/50 backdrop-blur-xl shadow-2xl space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="John Doe" required className="bg-background/50" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Work Email</Label>
                <Input id="email" type="email" placeholder="john@company.com" required className="bg-background/50" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="service">Interested In</Label>
              <select className="w-full h-10 px-3 py-2 rounded-md border border-input bg-background/50 text-sm focus:ring-2 focus:ring-primary outline-none appearance-none">
                <option>SaaS Development</option>
                <option>Elite E-commerce</option>
                <option>Local Authority Dominance</option>
                <option>Custom Enterprise Tech</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Project Details</Label>
              <Textarea id="message" placeholder="Tell us about your project goals and budget..." required className="min-h-[120px] bg-background/50" />
            </div>
            <Button type="submit" className="w-full h-14 rounded-full text-lg font-bold group bg-primary hover:bg-primary/90" disabled={loading}>
              {loading ? "Sending..." : "Submit Inquiry"}
              <MessageSquare className="ml-2 h-5 w-5 transition-transform group-hover:scale-110" />
            </Button>
            <p className="text-center text-xs text-muted-foreground">
              By submitting, you agree to our privacy policy and terms.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
