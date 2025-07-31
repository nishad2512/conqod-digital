import Link from "next/link";
import { Button } from "@/components/ui/button";
import Metallictorus from "./metallictorus";

export default function Hero() {
  return (
    <section id="home" className="relative w-full h-[80dvh] min-h-[600px] overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20">
        <Metallictorus />
      </div>
      <div className="container relative z-10 mx-auto flex h-full flex-col items-center justify-center gap-6 px-4 text-center md:px-6">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tighter text-accent sm:text-5xl md:text-6xl lg:text-7xl">
            Code, Conquer, Innovate
          </h1>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
            We build cutting-edge digital solutions that empower businesses to thrive in a fast-paced world. Let&apos;s
            build the future, together.
          </p>
        </div>
        <div className="flex flex-col gap-2 min-[400px]:flex-row">
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="#services">Our Services</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="#contact">Get in Touch</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
