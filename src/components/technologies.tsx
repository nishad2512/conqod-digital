import { Card, CardContent } from "@/components/ui/card";
import { Component, ServerCog, Database, Cloud, Cog, Wind, GitMerge, Container, Code, Leaf, Waypoints } from "lucide-react";

const technologies = [
  { name: "React", icon: <Component className="h-8 w-8 text-accent" /> },
  { name: "Node.js", icon: <svg role="img" viewBox="0 0 48 48" className="h-8 w-8 text-accent fill-current"><path d="M46.4,21.78,28.23,11.2a4,4,0,0,0-4,0L6.05,21.78a4,4,0,0,0-2,3.46V42.6a4,4,0,0,0,2,3.47l18.18,10.58a4,4,0,0,0,4,0L46.4,46.07a4,4,0,0,0,2-3.47V25.24A4,4,0,0,0,46.4,21.78ZM26.23,49.53,11.3,41.27V24.76L26.23,33ZM28,15.6,40.6,22.8,32,27.65,19.4,20.45ZM9.48,22.8,22,15.6l8,4.62L17.52,27.65ZM28.23,33v16.5L43.15,41.27V24.76Z"></path></svg> },
  { name: "Python", icon: <Code className="h-8 w-8 text-accent" /> },
  { name: "Django", icon: <svg role="img" viewBox="0 0 24 24" className="h-8 w-8 text-accent fill-current"><path d="M0 16.533h2.933V8.02H7.34v8.513h2.933V5.087h-10.27zm10.27 0h2.933V5.087H10.27zM15.84 5.087h5.133c1.76 0 3.027 1.267 3.027 3.027v5.306c0 1.848-1.267 3.115-3.027 3.115h-5.133zm2.933 2.933v5.48h1.467c.88 0 1.467-.587 1.467-1.467V9.487c0-.88-.587-1.467-1.467-1.467z"/></svg> },
  { name: "Tailwind CSS", icon: <Wind className="h-8 w-8 text-accent" /> },
  { name: "Flutter", icon: <svg role="img" viewBox="0 0 24 24" className="h-8 w-8 text-accent fill-current"><path d="m13.492 1.348-.737.737 8.351 8.351L11.018 20.52l-2.072 2.072 12.327-12.327-7.78-7.917zM11.91 8.653 4.636 15.92l2.083 2.083 7.263-7.263-2.072-2.087zM8.79 11.776l-2.08 2.08L12.58 19.72l2.08-2.08-5.87-5.864z"/></svg> },
  { name: "Git", icon: <GitMerge className="h-8 w-8 text-accent" /> },
  { name: "Docker", icon: <Container className="h-8 w-8 text-accent" /> },
  { name: "PostgreSQL", icon: <Database className="h-8 w-8 text-accent" /> },
  { name: "MongoDB", icon: <Leaf className="h-8 w-8 text-accent" /> },
];

export default function Technologies() {
  return (
    <section id="technologies" className="w-full py-12 md:py-24 lg:py-32 bg-black">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-3">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-white">Technologies We Use</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed">
              We leverage cutting-edge technologies to deliver exceptional solutions
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-5xl pt-12">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-5 md:gap-8">
                {technologies.map((tech) => (
                    <Card key={tech.name} className="flex flex-col items-center justify-center p-6 bg-[#111111] border border-primary/30 rounded-lg">
                        <CardContent className="flex flex-col items-center justify-center gap-4 p-0">
                            {tech.icon}
                            <p className="text-sm font-medium text-muted-foreground">{tech.name}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
}