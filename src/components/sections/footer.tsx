"use client";

import { Rocket, Twitter, Linkedin, Github, Mail, Phone } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="py-16 border-t bg-background overflow-hidden w-full">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="sm:col-span-2 space-y-6">
            <div className="flex items-center gap-2 font-headline text-2xl font-bold text-gradient">
              <Rocket className="h-6 w-6 text-primary" />
              Preplinc Systems
            </div>
            <p className="text-muted-foreground max-w-sm">
              Global engineering hub providing high-performance web systems and AI agents. Built by IIT graduates for visionaries worldwide.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                priyanshuabc987@gmail.com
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
            <h4 className="font-bold text-sm uppercase tracking-widest text-primary/70">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground font-medium">
              <li><Link href="/#services" className="hover:text-primary">High-Performance Web</Link></li>
              <li><Link href="/#services" className="hover:text-primary">Mobile App Dev</Link></li>
              <li><Link href="/#services" className="hover:text-primary">WhatsApp Automation</Link></li>
              <li><Link href="/#services" className="hover:text-primary">AI Business Agents</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-sm uppercase tracking-widest text-primary/70">Global Reach</h4>
            <ul className="space-y-2 text-sm text-muted-foreground font-medium">
              <li className="hover:text-primary">London & UK</li>
              <li className="hover:text-primary">San Francisco & USA</li>
              <li className="hover:text-primary">Bangalore & Mumbai</li>
              <li className="hover:text-primary">Dubai & Singapore</li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground font-medium">
          <p>© 2026 Preplinc Systems. Led by Priyanshu Jayswal.</p>
          <div className="flex gap-6">
            <span className="hover:text-primary cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-primary cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
