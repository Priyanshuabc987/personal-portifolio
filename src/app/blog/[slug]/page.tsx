
"use client";

import { use } from "react";
import { blogPosts } from "../page";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, Clock, Share2 } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default function BlogPostDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="min-h-screen pt-32 pb-24 overflow-x-hidden">
      <article className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto space-y-12">
          <Link href="/blog" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Blog
          </Link>

          <div className="space-y-6">
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> {post.date}</span>
              <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {post.readTime}</span>
              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase">{post.tag}</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">{post.title}</h1>
            <p className="text-xl text-muted-foreground leading-relaxed italic border-l-4 border-primary/30 pl-6">
              {post.excerpt}
            </p>
          </div>

          <div className="prose prose-invert prose-primary max-w-none space-y-8 text-lg text-muted-foreground leading-relaxed">
            <p>
              In today's fast-paced digital economy, high-performance systems are no longer a luxury—they are a prerequisite for growth. At Preplinc Systems, we see businesses struggling with outdated templates and manual processes that leak potential revenue daily.
            </p>
            
            <h2 className="text-2xl font-bold text-foreground">The Problem with Generic Solutions</h2>
            <p>
              Many founders start with builders like Wix or Shopify templates. While they offer a quick start, they often come with heavy overhead, bloated code, and poor SEO architecture. For a business aiming for global ranking in high-tech hubs like Bangalore, London, or San Francisco, every millisecond of load time counts.
            </p>

            <h2 className="text-2xl font-bold text-foreground">Engineered for Success</h2>
            <p>
              Our approach leverages the power of Next.js and AI Agents. By automating query handling through WhatsApp and building bespoke web architectures, we ensure that your business operates at maximum efficiency even while you sleep.
            </p>

            <div className="p-8 rounded-3xl bg-primary/5 border border-primary/10 my-12">
              <h3 className="text-xl font-bold text-primary mb-4">Key Takeaways:</h3>
              <ul className="list-disc pl-6 space-y-3">
                <li>Custom-coded architectures outrank templates 9 times out of 10.</li>
                <li>WhatsApp Automation can handle 100% of initial lead qualification queries.</li>
                <li>Global SEO requires localized meta-strategies for top tech cities.</li>
              </ul>
            </div>

            <p>
              If you're looking to scale your business using modern technology, we are here to help. Our team of IIT graduates specializes in solving real-world business problems through code.
            </p>
          </div>

          <div className="pt-12 border-t flex items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">PJ</div>
              <div>
                <p className="font-bold">Priyanshu Jayswal</p>
                <p className="text-sm text-muted-foreground">Founder, Preplinc Systems</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Share2 className="h-5 w-5" />
            </Button>
          </div>

          <div className="p-10 rounded-[2.5rem] bg-gradient-to-br from-primary/20 to-secondary/20 border border-white/10 text-center space-y-6">
            <h3 className="text-3xl font-bold">Ready to build something similar?</h3>
            <p className="text-muted-foreground max-w-md mx-auto">Book a free strategy call to see how we can automate your growth.</p>
            <Button size="lg" className="rounded-full px-10 h-14 bg-primary hover:bg-primary/90" asChild>
              <Link href="/#contact">Book Strategy Call</Link>
            </Button>
          </div>
        </div>
      </article>
    </main>
  );
}
