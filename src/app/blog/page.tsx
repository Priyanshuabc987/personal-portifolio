
"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import Image from "next/image";

const blogPosts = [
  {
    title: "Why Startups in Bangalore are Switching to Next.js for SEO",
    excerpt: "Discover how server-side rendering and static generation are helping local businesses rank faster in competitive tech hubs.",
    date: "Oct 24, 2024",
    readTime: "5 min read",
    tag: "Web Dev",
    slug: "nextjs-seo-bangalore"
  },
  {
    title: "The ROI of WhatsApp Automation for Indian E-commerce",
    excerpt: "How a simple ₹5,000 automation can save you lakhs in lost leads and manual customer support effort.",
    date: "Oct 20, 2024",
    readTime: "4 min read",
    tag: "Automation",
    slug: "whatsapp-automation-roi"
  },
  {
    title: "Building Custom AI Agents vs Using Generic GPTs",
    excerpt: "Why businesses in Mumbai and Delhi are investing in bespoke AI workflows to maintain data privacy and efficiency.",
    date: "Oct 15, 2024",
    readTime: "7 min read",
    tag: "AI",
    slug: "custom-ai-agents"
  }
];

export default function BlogPage() {
  return (
    <main className="min-h-screen pt-32 pb-24">
      <div className="container px-4 md:px-6">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="space-y-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold">Preplinc <span className="text-gradient">Tech Insights</span></h1>
            <p className="text-muted-foreground text-lg">Engineering guides for modern businesses in India's top tech cities.</p>
          </div>

          <div className="grid gap-8">
            {blogPosts.map((post, idx) => (
              <Link 
                key={idx} 
                href={`/blog/${post.slug}`}
                className="group p-6 md:p-8 rounded-[2.5rem] border bg-card/30 backdrop-blur-sm hover:border-primary/50 transition-all shadow-xl"
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="bg-primary/10 text-primary font-bold uppercase tracking-wider">
                      {post.tag}
                    </Badge>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground font-medium">
                      <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {post.date}</span>
                      <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {post.readTime}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <h2 className="text-2xl md:text-3xl font-bold group-hover:text-primary transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="flex items-center text-primary font-bold text-sm">
                    Read Full Article <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-2" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
