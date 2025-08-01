import Link from "next/link";
import ConqodLogo from "./conqod-logo";
import { Twitter, Facebook, Linkedin, Instagram, ArrowRight } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

export default function Footer() {
  return (
    <footer className="w-full bg-black text-white py-12 px-4 md:px-6">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="flex flex-col gap-4">
          <ConqodLogo />
          <p className="text-sm text-muted-foreground max-w-xs">
            Building cutting-edge web and mobile solutions that help businesses innovate and grow.
          </p>
          <div className="flex items-center gap-4 mt-2">
            <Link href="#" aria-label="Twitter">
              <Twitter className="h-5 w-5 text-muted-foreground hover:text-white transition-colors" />
            </Link>
            <Link href="#" aria-label="Facebook">
              <Facebook className="h-5 w-5 text-muted-foreground hover:text-white transition-colors" />
            </Link>
            <Link href="#" aria-label="LinkedIn">
              <Linkedin className="h-5 w-5 text-muted-foreground hover:text-white transition-colors" />
            </Link>
            <Link href="#" aria-label="Instagram">
              <Instagram className="h-5 w-5 text-muted-foreground hover:text-white transition-colors" />
            </Link>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-3">
            <li><Link href="#home" className="text-sm text-muted-foreground hover:text-white transition-colors">Home</Link></li>
            <li><Link href="#about" className="text-sm text-muted-foreground hover:text-white transition-colors">About</Link></li>
            <li><Link href="#services" className="text-sm text-muted-foreground hover:text-white transition-colors">Services</Link></li>
            <li><Link href="#portfolio" className="text-sm text-muted-foreground hover:text-white transition-colors">Portfolio</Link></li>
            <li><Link href="#contact" className="text-sm text-muted-foreground hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Services</h3>
          <ul className="space-y-3">
            <li><Link href="#home" className="text-sm text-muted-foreground hover:text-white transition-colors">Web Development</Link></li>
            <li><Link href="#about" className="text-sm text-muted-foreground hover:text-white transition-colors"></Link></li>
            <li><Link href="#services" className="text-sm text-muted-foreground hover:text-white transition-colors">Services</Link></li>
            <li><Link href="#portfolio" className="text-sm text-muted-foreground hover:text-white transition-colors">Portfolio</Link></li>
            <li><Link href="#contact" className="text-sm text-muted-foreground hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
          <p className="text-sm text-muted-foreground mb-4">Subscribe to our newsletter to receive updates and news.</p>
          <form className="flex items-center relative">
            <Input 
              type="email" 
              placeholder="Your email" 
              className="bg-black/50 border-conqod-light/10 rounded-lg w-full pr-10" 
            />
            <Button type="submit" variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 text-muted-foreground hover:text-white hover:bg-transparent">
              <ArrowRight className="h-5 w-5" />
            </Button>
          </form>
        </div>
      </div>
      <div className="container mx-auto mt-12 pt-8 border-t border-primary/30 flex flex-col md:flex-row items-center justify-between">
        <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Conqod. All rights reserved.</p>
        <div className="flex items-center gap-6 mt-4 md:mt-0">
          <Link href="#" className="text-sm text-muted-foreground hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="#" className="text-sm text-muted-foreground hover:text-white transition-colors">Terms of Service</Link>
          <Link href="#" className="text-sm text-muted-foreground hover:text-white transition-colors">Cookie Policy</Link>
        </div>
      </div>
    </footer>
  );
}
