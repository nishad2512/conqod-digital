import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="relative w-full h-[80dvh] min-h-[600px] overflow-hidden">
      <div className="container relative z-10 mx-auto grid h-full items-center gap-6 px-4 md:grid-cols-2 md:px-6">
        <div className="space-y-4 text-left">
          <h1 className="text-4xl font-bold tracking-tighter text-accent sm:text-5xl md:text-6xl lg:text-7xl">
            Code, Conquer, Innovate
          </h1>
          <p className="max-w-[700px] text-muted-foreground md:text-xl">
            We build cutting-edge digital solutions that empower businesses to thrive in a fast-paced world. Let&apos;s
            build the future, together.
          </p>
          <div className="flex flex-col gap-2 min-[400px]:flex-row">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="#services">Our Services</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="#contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
        <div className="relative h-full w-full hidden md:flex items-center justify-center">
            <div className="w-[500px] h-[500px]">
                <Image
                  src="https://placehold.co/500x500.png"
                  alt="Abstract Graphic"
                  width={500}
                  height={500}
                  className="animate-spin-slow"
                  data-ai-hint="abstract graphic"
                />
            </div>
        </div>
      </div>
    </section>
  );
}