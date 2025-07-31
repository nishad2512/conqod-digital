import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "./ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const portfolioItems = [
  {
    title: "Project Alpha",
    description: "A comprehensive web platform for enterprise resource planning.",
    image: "https://placehold.co/600x400.png",
    hint: "website screenshot",
  },
  {
    title: "Project Beta",
    description: "A sleek mobile application for social networking and event management.",
    image: "https://placehold.co/600x400.png",
    hint: "mobile app",
  },
  {
    title: "Project Gamma",
    description: "An e-commerce solution with a focus on user experience and conversion optimization.",
    image: "https://placehold.co/600x400.png",
    hint: "ecommerce platform",
  },
  {
    title: "Project Delta",
    description: "A data visualization dashboard for analyzing complex business metrics.",
    image: "https://placehold.co/600x400.png",
    hint: "dashboard interface",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="w-full py-12 md:py-24 lg:py-32 bg-primary/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-primary px-3 py-1 text-sm text-primary-foreground">Our Work</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-accent">Our Portfolio</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Check out some of the amazing projects we have delivered for our clients.
            </p>
          </div>
        </div>
        <div className="mx-auto grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2 pt-12">
          {portfolioItems.map((item, index) => (
            <Card key={index} className="overflow-hidden transition-transform transform hover:-translate-y-2 duration-300">
              <CardHeader className="p-0">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={600}
                  height={400}
                  className="aspect-video w-full object-cover"
                  data-ai-hint={item.hint}
                />
              </CardHeader>
              <CardContent className="p-6">
                <CardTitle className="text-xl font-bold text-accent">{item.title}</CardTitle>
                <CardDescription className="mt-2 text-muted-foreground">{item.description}</CardDescription>
                 <Button variant="link" className="p-0 h-auto mt-4 text-accent">
                    <Link href="#" className="flex items-center">
                    View Project <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
