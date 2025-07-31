import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CodeXml, Smartphone, PenTool, ShieldCheck, CloudCog, LineChart } from "lucide-react";

const services = [
  {
    icon: <CodeXml className="h-10 w-10 text-accent" />,
    title: "Web Development",
    description: "Building robust, scalable, and secure web applications tailored to your business needs.",
  },
  {
    icon: <Smartphone className="h-10 w-10 text-accent" />,
    title: "Mobile Apps",
    description: "Creating intuitive and high-performance mobile applications for both iOS and Android platforms.",
  },
  {
    icon: <PenTool className="h-10 w-10 text-accent" />,
    title: "UI/UX Design",
    description: "Designing beautiful, user-friendly interfaces that provide an exceptional user experience.",
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-accent" />,
    title: "Quality Assurance",
    description: "Ensuring your digital products are bug-free, reliable, and meet the highest quality standards.",
  },
  {
    icon: <CloudCog className="h-10 w-10 text-accent" />,
    title: "DevOps & Cloud",
    description: "Streamlining development and deployment processes with modern DevOps practices and cloud infrastructure.",
  },
  {
    icon: <LineChart className="h-10 w-10 text-accent" />,
    title: "Digital Strategy",
    description: "Providing expert guidance to help you navigate the digital landscape and achieve your business goals.",
  },
];

export default function Services() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-primary px-3 py-1 text-sm text-primary-foreground">Our Services</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-accent">What We Do</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We provide a comprehensive suite of digital services to bring your vision to life.
            </p>
          </div>
        </div>
        <div className="mx-auto grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 pt-12">
          {services.map((service, index) => (
            <Card key={index} className="flex flex-col items-center text-center p-6 bg-card hover:bg-primary/40 transition-colors duration-300">
              <CardHeader>
                {service.icon}
              </CardHeader>
              <CardContent className="space-y-2">
                <CardTitle className="text-xl font-bold text-accent">{service.title}</CardTitle>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
