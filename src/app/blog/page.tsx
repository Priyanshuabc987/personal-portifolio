
"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, ArrowRight } from "lucide-react";

export const blogPosts = [
  {
    title: "Global Next.js SEO Strategy for 2026",
    excerpt: "How we use server-side rendering to rank startups globally, from Bangalore to San Francisco.",
    date: "Feb 12, 2026",
    readTime: "6 min read",
    tag: "Web Dev",
    slug: "nextjs-seo-global-strategy"
  },
  {
    title: "WhatsApp Automation: Solving Customer Queries Without Manual Effort",
    excerpt: "How to use automated menus and AI bots to handle thousands of messages instantly.",
    date: "Feb 10, 2026",
    readTime: "5 min read",
    tag: "Automation",
    slug: "whatsapp-automation-queries"
  },
  {
    title: "Building Autonomous AI Agents for E-commerce",
    excerpt: "Automate your inventory, customer support, and sales tracking using custom LLM agents.",
    date: "Feb 08, 2026",
    readTime: "8 min read",
    tag: "AI",
    slug: "ai-agents-ecommerce"
  },
  {
    title: "Why IIT Engineers are Leading the AI Revolution",
    excerpt: "The intersection of core engineering logic and modern LLM capabilities.",
    date: "Feb 05, 2026",
    readTime: "4 min read",
    tag: "Engineering",
    slug: "iit-engineers-ai"
  },
  {
    title: "Custom vs Template: Why Startups Fail with Wix/Shopify",
    excerpt: "The hidden performance costs of using site builders vs custom-coded Next.js systems.",
    date: "Feb 01, 2026",
    readTime: "7 min read",
    tag: "Web Dev",
    slug: "custom-vs-template-performance"
  },
  {
    title: "Scaling WhatsApp API for Real Estate Lead Gen",
    excerpt: "Case study on how a real estate firm captured 300% more leads with an automated bot.",
    date: "Jan 28, 2026",
    readTime: "6 min read",
    tag: "Case Study",
    slug: "whatsapp-real-estate-leads"
  },
  {
    title: "The Future of Hybrid Mobile Apps in 2026",
    excerpt: "Choosing between React Native, Flutter, and PWA for global scalability.",
    date: "Jan 25, 2026",
    readTime: "5 min read",
    tag: "Mobile",
    slug: "hybrid-mobile-apps-future"
  },
  {
    title: "Optimizing Web Vitals for Global Ranking",
    excerpt: "Why your site needs sub-500ms load times to compete in top-tier tech cities.",
    date: "Jan 20, 2026",
    readTime: "9 min read",
    tag: "Performance",
    slug: "optimizing-web-vitals"
  },
  {
    title: "How AI Agents are Replacing VAs in Modern Businesses",
    excerpt: "The ROI of replacing manual operations with AI-powered workflows.",
    date: "Jan 15, 2026",
    readTime: "6 min read",
    tag: "AI",
    slug: "ai-vs-va-roi"
  },
  {
    title: "Integrating Automated Payment Menus in WhatsApp",
    excerpt: "Closing sales directly inside the chat window using Stripe and WhatsApp API.",
    date: "Jan 10, 2026",
    readTime: "5 min read",
    tag: "Automation",
    slug: "whatsapp-payment-integration"
  }
];

export default function BlogPage() {
  return (
    <main className="min-h-screen pt-32 pb-24 overflow-x-hidden w-full">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="space-y-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold">Preplinc <span className="text-gradient">Systems Insights</span></h1>
            <p className="text-muted-foreground text-lg">Global engineering guides for modern businesses, startups, and founders.</p>
          </div>

          <div className="grid gap-8">
            {blogPosts.map((post, idx) => (
              <Link 
                key={idx} 
                href={`/blog/${post.slug}`}
                className="group p-6 md:p-8 rounded-[2.5rem] border bg-card/30 backdrop-blur-sm hover:border-primary/50 transition-all shadow-xl block"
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
