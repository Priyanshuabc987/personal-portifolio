"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Calendar, MessageSquare, Zap, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function ContactForm() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "Custom Website",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Construct WhatsApp message
    const waMessage = `Hi Priyanshu, my name is ${formData.name}. I'm interested in: ${formData.service}. \n\nDetails: ${formData.message} \n\nMy email: ${formData.email}`;
    const waUrl = `https://wa.me/917307134641?text=${encodeURIComponent(waMessage)}`;

    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Redirecting to WhatsApp...",
        description: "Your details are ready to send.",
      });
      window.open(waUrl, '_blank');
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 bg-muted/20 overflow-hidden w-full">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="outline" className="text-secondary border-secondary/30 bg-secondary/5 font-bold px-4 py-1">
                LET'S BUILD
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold">Start Your <span className="text-gradient">Next Project</span></h2>
              <p className="text-muted-foreground text-lg leading-relaxed max-w-lg">
                I'm currently accepting 2-3 new projects. Whether it's a website or complex AI automation, I'll build it from scratch to your exact needs.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 rounded-2xl border bg-card/30 backdrop-blur-sm">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-bold">Fast Response</div>
                  <div className="text-sm text-muted-foreground">Expect a reply within 2-4 hours.</div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl border bg-card/30 backdrop-blur-sm">
                <div className="h-12 w-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary">
                  <Zap className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-bold">No Templates</div>
                  <div className="text-sm text-muted-foreground">Every solution is custom-coded for you.</div>
                </div>
              </div>
              
              <Button size="lg" className="w-full rounded-full h-14 bg-background border text-foreground hover:bg-muted" onClick={() => window.open('https://wa.me/917307134641', '_blank')}>
                <Calendar className="mr-2 h-5 w-5" />
                Schedule a 15-min Discovery Call
              </Button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-8 md:p-10 rounded-[2.5rem] border bg-card/50 backdrop-blur-xl shadow-2xl space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input 
                  id="name" 
                  placeholder="Your name" 
                  required 
                  className="bg-background/50" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="email@example.com" 
                  required 
                  className="bg-background/50" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="service">Interested In</Label>
              <select 
                id="service"
                className="w-full h-10 px-3 py-2 rounded-md border border-input bg-background/50 text-sm focus:ring-2 focus:ring-primary outline-none appearance-none"
                value={formData.service}
                onChange={(e) => setFormData({...formData, service: e.target.value})}
              >
                <option>Custom Website</option>
                <option>Mobile App Development</option>
                <option>WhatsApp Automation</option>
                <option>AI / LLM Integration</option>
                <option>Call / Meeting</option>
                <option>Other Automation</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Project Details & Budget</Label>
              <Textarea 
                id="message" 
                placeholder="Briefly describe what you're looking to build..." 
                required 
                className="min-h-[120px] bg-background/50" 
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              />
            </div>
            <Button type="submit" className="w-full h-14 rounded-full text-lg font-bold group bg-primary hover:bg-primary/90" disabled={loading}>
              {loading ? "Sending..." : "Send Message"}
              <MessageSquare className="ml-2 h-5 w-5 transition-transform group-hover:scale-110" />
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
