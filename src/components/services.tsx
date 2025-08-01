import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CodeXml, Smartphone, LayoutTemplate, Lock, Briefcase, Cog, ArrowRight } from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: <CodeXml className="h-8 w-8 text-accent" />,
    title: "Web Development",
    description: "Custom websites and web applications built with modern frameworks and best practices.",
  },
  {
    icon: <Smartphone className="h-8 w-8 text-accent" />,
    title: "Mobile App Development",
    description: "Cross-platform and native mobile applications for iOS and Android.",
  },
  {
    icon: <LayoutTemplate className="h-8 w-8 text-accent" />,
    title: "UI/UX Design",
    description: "User-centered design that enhances engagement and delivers exceptional user experiences.",
  },
  {
    icon: <Lock className="h-8 w-8 text-accent" />,
    title: "E-commerce Solutions",
    description: "End-to-end e-commerce platforms with secure payment integration and inventory management.",
  },
  {
    icon: <Briefcase className="h-8 w-8 text-accent" />,
    title: "Cloud Services",
    description: "Cloud infrastructure setup, management, and deployment with AWS, Azure, or GCP.",
  },
  {
    icon: <Cog className="h-8 w-8 text-accent" />,
    title: "API Development",
    description: "RESTful and GraphQL APIs that connect your systems and enable seamless integration.",
  },
];

export default function Services() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-conqod-dark to-conqod-dark/95">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tighter sm:text-4xl text-white">Our Services</h2>
            <p className="max-w-[800px] text-muted-foreground">
              We offer comprehensive digital solutions tailored to your business needs
            </p>
          </div>
        </div>
        <div className="mx-auto grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 pt-12">
          {services.map((service, index) => (
            <Card key={index} className="flex flex-col p-6 bg-black/50 border-0 rounded-xl shadow-[0_4px_12px_rgba(224,224,224,0.05)] hover:shadow-[0_6px_16px_rgba(224,224,224,0.15)] transition-all duration-300">
              <CardHeader className="p-0 !pb-4">
                {service.icon}
              </CardHeader>
              <CardContent className="flex flex-col flex-grow p-0 space-y-2">
                <CardTitle className="text-xl font-bold text-white">{service.title}</CardTitle>
                <p className="text-muted-foreground flex-grow">{service.description}</p>
                <Link href="#" className="flex items-center text-sm text-muted-foreground hover:text-accent transition-colors pt-2">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
