import { Zap, Smile, Building, Timer } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

export default function About() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-black text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-10 text-center">
          <div className="space-y-2">
            <h2 className="text-xl font-semibold tracking-tighter text-accent sm:text-4xl md:text-4xl">
              About Conqod
            </h2>
            <p className="max-w-[800px] text-muted-foreground">
              We are a passionate team of developers, designers and digital strategists dedicated to crafting exceptional digital experiences that drive business growth.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl gap-10 py-12 sm:grid-cols-2">
            <Card className="bg-black/50 border border-conqod-light/10 rounded-xl hover:shadow-[0_6px_16px_rgba(224,224,224,0.15)] transition-all duration-300">
                <CardHeader>
                    <div className="rounded-md bg-conqod-light/10 p-2 text-primary-foreground w-fit">
                        <Zap className="h-6 w-6 text-accent" />
                    </div>
                </CardHeader>
                <CardContent className="space-y-2 !pt-0">
                    <CardTitle className="text-xl font-bold text-left">Innovative Solutions</CardTitle>
                    <p className="text-muted-foreground text-left">
                    We leverage cutting-edge technologies to solve complex problems elegantly.
                    </p>
                </CardContent>
            </Card>
             <Card className="bg-black/50 border border-conqod-light/10 rounded-xl hover:shadow-[0_6px_16px_rgba(224,224,224,0.15)] transition-all duration-300">
                <CardHeader>
                    <div className="rounded-md bg-conqod-light/10 p-2 text-primary-foreground w-fit">
                        <Smile className="h-6 w-6 text-accent" />
                    </div>
                </CardHeader>
                <CardContent className="space-y-2 !pt-0">
                    <CardTitle className="text-xl font-bold text-left">User-Centric Design</CardTitle>
                    <p className="text-muted-foreground text-left">
                    Beautiful, intuitive interfaces that deliver exceptional user experiences.
                    </p>
                </CardContent>
            </Card>
             <Card className="bg-black/50 border border-conqod-light/10 rounded-xl hover:shadow-[0_6px_16px_rgba(224,224,224,0.15)] transition-all duration-300">
                <CardHeader>
                    <div className="rounded-md bg-conqod-light/10 p-2 text-primary-foreground w-fit">
                        <Building className="h-6 w-6 text-accent" />
                    </div>
                </CardHeader>
                <CardContent className="space-y-2 !pt-0">
                    <CardTitle className="text-xl font-bold text-left">Scalable Architecture</CardTitle>
                    <p className="text-muted-foreground text-left">
                    Future-proof systems that grow seamlessly with your business needs.
                    </p>
                </CardContent>
            </Card>
             <Card className="bg-black/50 border border-conqod-light/10 rounded-xl hover:shadow-[0_6px_16px_rgba(224,224,224,0.15)] transition-all duration-300">
                <CardHeader>
                    <div className="rounded-md bg-conqod-light/10 p-2 text-primary-foreground w-fit">
                        <Timer className="h-6 w-6 text-accent" />
                    </div>
                </CardHeader>
                <CardContent className="space-y-2 !pt-0">
                    <CardTitle className="text-xl font-bold text-left">Reliable Delivery</CardTitle>
                    <p className="text-muted-foreground text-left">
                    Consistent, on-time project delivery with transparent communication.
                    </p>
                </CardContent>
            </Card>
        </div>
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <p className="max-w-[800px] text-muted-foreground">
            Since our founding, we&apos;ve helped clients across various industries transform their digital presence and achieve business objectives through technology. Our focus on quality, innovation, and client satisfaction has made us a trusted partner for businesses seeking to thrive in the digital landscape.
          </p>
        </div>
      </div>
    </section>
  );
}
