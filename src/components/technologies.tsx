import { Card, CardContent } from "@/components/ui/card";
import { Component, ServerCog, Database, Cloud, Cog, Wind } from "lucide-react";

const technologies = [
  { name: "React", icon: <Component className="h-8 w-8 text-accent" /> },
  { name: "Node.js", icon: <ServerCog className="h-8 w-8 text-accent" /> },
  { name: "Next.js", icon: <svg role="img" viewBox="0 0 128 128" className="h-8 w-8 text-accent fill-current"><path d="M64 128C99.3462 128 128 99.3462 128 64C128 28.6538 99.3462 0 64 0C28.6538 0 0 28.6538 0 64C0 99.3462 28.6538 128 64 128ZM43.3333 103.8L89.4444 43.3333H72.2222V24.2L26.1111 84.6667H43.3333V103.8Z"></path></svg> },
  { name: "Databases", icon: <Database className="h-8 w-8 text-accent" /> },
  { name: "Cloud Services", icon: <Cloud className="h-8 w-8 text-accent" /> },
  { name: "API Development", icon: <Cog className="h-8 w-8 text-accent" /> },
  { name: "Tailwind CSS", icon: <Wind className="h-8 w-8 text-accent" /> },
];

export default function Technologies() {
  return (
    <section id="technologies" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-primary px-3 py-1 text-sm text-primary-foreground">Our Stack</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-accent">Technologies We Use</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We leverage the latest and greatest technologies to build powerful and efficient applications.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-5xl pt-12">
            <div className="flex flex-wrap justify-center gap-8">
                {technologies.map((tech) => (
                <div key={tech.name} className="flex flex-col items-center gap-2 text-center">
                    {tech.icon}
                    <p className="text-sm font-medium text-muted-foreground">{tech.name}</p>
                </div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
}
