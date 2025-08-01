import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="bg-black relative w-full h-[80dvh] min-h-[600px] overflow-hidden">
      <div className="container relative z-10 mx-auto grid h-full items-center gap-6 px-4 md:grid-cols-2 md:px-6">
        <div className="space-y-7 text-left">
          <h1 className="text-lg font-semibold gradient-text text-accent sm:text-5xl md:text-6xl lg:text-6xl">
            Code, <br />Conquer, <br />Innovate
          </h1>
          <p className="max-w-[800px] text-muted-foreground md:text-lg">
          We Build Powerful Web & App Solutions
          </p>
          <div className="flex flex-col gap-3 min-[400px]:flex-row">
            <Button asChild size="lg" variant="outline" className="rounded-lg p-6 font-medium shadow-[0_4px_12px_rgba(224,224,224,0.15)] hover:shadow-[0_6px_16px_rgba(224,224,224,0.25)] transition-all duration-300">
              <Link href="#services">Our Services</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-lg p-6 font-medium shadow-[0_4px_12px_rgba(224,224,224,0.15)] hover:shadow-[0_6px_16px_rgba(224,224,224,0.25)] transition-all duration-300">
              <Link href="#contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
        <div className="relative h-full w-full hidden md:flex items-center justify-center">
            <div className="w-100% h-100%">
                <Image
                  src="/logo.png"
                  alt="Abstract Graphic"
                  width={600}
                  height={600}
                  className="animate-[spin_10s_ease-in-out_infinite]"
                  data-ai-hint="abstract graphic"
                />
            </div>
        </div>
      </div>
    </section>
  );
}