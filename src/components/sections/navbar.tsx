"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Rocket } from "lucide-react";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-morphism border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-headline text-xl font-bold text-gradient">
          <Rocket className="h-5 w-5 text-primary" />
          <span className="whitespace-nowrap">PrepLInc Systems</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/#services" className="hover:text-primary transition-colors">Services</Link>
          <Link href="/#work" className="hover:text-primary transition-colors">Work</Link>
          <Link href="/blog" className="hover:text-primary transition-colors">Tech Blog</Link>
          <Link href="/profile" className="hover:text-primary transition-colors">About Me</Link>
        </div>

        <Button size="sm" className="rounded-full px-6 bg-primary hover:bg-primary/90" asChild>
          <Link href="/#contact">Get Started</Link>
        </Button>
      </div>
    </nav>
  );
}
