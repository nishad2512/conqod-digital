import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "./ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "./ui/badge";

const portfolioItems = [
  {
    category: "Web Development",
    title: "E-Commerce Platform",
    description: "A full-featured e-commerce platform with inventory management, payment processing, and customer analytics.",
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    image: "https://picsum.photos/600/400",
    hint: "ecommerce sale",
    link: "#",
  },
  {
    category: "Mobile App",
    title: "Travel Companion App",
    description: "A cross-platform mobile app that helps travelers find local attractions, restaurants, and accommodations.",
    technologies: ["Flutter", "Firebase", "Google Maps API"],
    image: "https://picsum.photos/600/400",
    hint: "cityscape dusk",
    link: "#",
  },
  {
    category: "Web Development",
    title: "Healthcare Management System",
    description: "A comprehensive healthcare management system for clinics to manage patients, appointments, and records.",
    technologies: ["React", "Django", "PostgreSQL", "Docker"],
    image: "https://picsum.photos/600/400",
    hint: "doctor computer",
    link: "#",
  },
  {
    category: "Web Development",
    title: "Real Estate Marketplace",
    description: "A platform connecting property buyers, sellers, and agents with advanced property search and virtual tours.",
    technologies: ["Next.js", "Node.js", "MongoDB", "AWS"],
    image: "https://picsum.photos/600/400",
    hint: "house model",
    link: "#",
  },
  {
    category: "Web Development",
    title: "Fitness Club",
    description: "A responsive web application for a fitness club featuring detailed pricing and membership packages. Quick Link for Enquiry about programs directly through WhatsApp.",
    technologies: ["React", "Tailwind CSS"],
    image: "https://picsum.photos/600/400",
    hint: "fitness gym",
    link: "#",
  },
  {
    category: "Web Development",
    title: "Restaurant Management System",
    description: "An integrated system for restaurants to manage orders, inventory, reservations, and staff scheduling.",
    technologies: ["React", "Express.js", "PostgreSQL", "Socket.io"],
    image: "https://picsum.photos/600/400",
    hint: "restaurant interior",
    link: "#",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-xl font-semibold tracking-tighter sm:text-4xl text-white">Our Portfolio</h2>
            <p className="max-w-[800px] text-muted-foreground">
              Explore our recent projects and see how we help businesses succeed
            </p>
          </div>
        </div>
        <div className="mx-auto grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 pt-12">
          {portfolioItems.map((item, index) => (
            <Card key={index} className="bg-black/50 border border-primary/30 rounded-lg overflow-hidden flex flex-col hover:shadow-[0_6px_16px_rgba(224,224,224,0.15)] transition-all duration-300">
              <div className="relative">
                <Image
                  src={`${item.image}?random=${index}`}
                  alt={item.title}
                  width={600}
                  height={400}
                  className="aspect-video w-full object-cover"
                  data-ai-hint={item.hint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <Badge variant="secondary" className="bg-primary text-primary-foreground text-xs">{item.category}</Badge>
                  <h3 className="text-xl font-bold text-white mt-2">{item.title}</h3>
                </div>
              </div>
              <CardContent className="p-6 flex flex-col flex-grow">
                <div className="space-y-4 flex-grow">
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {item.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs border-primary text-muted-foreground">{tech}</Badge>
                    ))}
                  </div>
                </div>
                <Button variant="link" className="p-0 h-auto mt-6 text-sm font-semibold text-white justify-start">
                  <Link href={item.link} className="flex items-center">
                    View Project Details <ArrowRight className="ml-2 h-4 w-4" />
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
