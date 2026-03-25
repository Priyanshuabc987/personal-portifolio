
"use client";

import { Rocket, Twitter, Linkedin, Github, Mail, Phone } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="py-16 border-t bg-background">
      <div className="container px-4 md:px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <div className="flex items-center gap-2 font-headline text-2xl font-bold text-gradient">
              <Rocket className="h-6 w-6 text-primary" />
              Preplinc
            </div>
            <p className="text-muted-foreground max-w-sm">
              We engineer high-performance web systems and AI agents for the next generation of businesses. Built by IIT graduates in Bangalore and Mumbai.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                priyanshu@preplinc.com
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                +91 7307134641
              </div>
            </div>
            <div className="flex gap-4">
              <a href="https://www.linkedin.com/in/priyanshu-jayswal-70613725a" target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
              </a>
              <Twitter className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
              <Github className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-bold text-sm uppercase tracking-widest text-primary/70">Navigation</h4>
            <ul className="space-y-2 text-sm text-muted-foreground font-medium">
              <li><Link href="/" className="hover:text-primary cursor-pointer">Home</Link></li>
              <li><Link href="/blog" className="hover:text-primary cursor-pointer">Tech Blog</Link></li>
              <li><Link href="/profile" className="hover:text-primary cursor-pointer">About Priyanshu</Link></li>
              <li><Link href="/#work" className="hover:text-primary cursor-pointer">Portfolio</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-sm uppercase tracking-widest text-primary/70">Hubs</h4>
            <ul className="space-y-2 text-sm text-muted-foreground font-medium">
              <li className="hover:text-primary">Web Dev Bangalore</li>
              <li className="hover:text-primary">Automation Mumbai</li>
              <li className="hover:text-primary">AI Agents Delhi</li>
              <li className="hover:text-primary">Custom Apps Hyderabad</li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground font-medium">
          <p>© 2024 Preplinc Systems. Led by Priyanshu Jayswal.</p>
          <div className="flex gap-6">
            <span className="hover:text-primary cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-primary cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
