import Link from "next/link";
import ConqodLogo from "./conqod-logo";
import { Github, Twitter, Linkedin } from "lucide-react";
import { Button } from "./ui/button";

export default function Footer() {
  return (
    <footer className="w-full py-6 px-4 md:px-6 border-t">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <ConqodLogo />
        </div>
        <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Conqod Digital. All rights reserved.</p>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" asChild>
            <Link href="#" aria-label="GitHub">
              <Github className="h-5 w-5 text-accent hover:text-accent/80" />
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href="#" aria-label="Twitter">
              <Twitter className="h-5 w-5 text-accent hover:text-accent/80" />
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href="#" aria-label="LinkedIn">
              <Linkedin className="h-5 w-5 text-accent hover:text-accent/80" />
            </Link>
          </Button>
        </div>
      </div>
    </footer>
  );
}
