
import { Rocket, Twitter, Linkedin, Github } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-12 border-t bg-background">
      <div className="container px-4 md:px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2 space-y-4">
            <div className="flex items-center gap-2 font-headline text-2xl font-bold text-gradient">
              <Rocket className="h-6 w-6 text-primary" />
              Ascend Digital
            </div>
            <p className="text-muted-foreground max-w-sm">
              Engineering high-ticket digital experiences that drive growth, trust, and authority. Built by IIT engineers for global visionaries.
            </p>
            <div className="flex gap-4">
              <Twitter className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
              <Linkedin className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
              <Github className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="font-bold">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="hover:text-primary cursor-pointer">SaaS Development</li>
              <li className="hover:text-primary cursor-pointer">Premium E-commerce</li>
              <li className="hover:text-primary cursor-pointer">Tech Audits</li>
              <li className="hover:text-primary cursor-pointer">AI Implementation</li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-bold">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="hover:text-primary cursor-pointer">About Us</li>
              <li className="hover:text-primary cursor-pointer">Case Studies</li>
              <li className="hover:text-primary cursor-pointer">Contact</li>
              <li className="hover:text-primary cursor-pointer">Careers</li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© 2024 Ascend Digital. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-primary cursor-pointer">Privacy Policy</span>
            <span className="hover:text-primary cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
