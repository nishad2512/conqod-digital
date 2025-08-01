"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote: "The custom healthcare management system Conqod built has streamlined our operations and improved patient satisfaction. I highly recommend their services.",
    name: "David Park",
    title: "Founder, HealthTech",
    avatar: "https://placehold.co/100x100.png",
    fallback: "DP"
  },
  {
    quote: "Working with Conqod was a game-changer for our business. Their expertise and dedication are unmatched.",
    name: "Jane Doe",
    title: "CEO, Innovate Inc.",
    avatar: "https://placehold.co/100x100.png",
    fallback: "JD"
  },
  {
    quote: "The team delivered a high-quality product on time and on budget. We couldn't be happier with the results.",
    name: "John Smith",
    title: "CTO, Tech Solutions",
    avatar: "https://placehold.co/100x100.png",
    fallback: "JS"
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 bg-black">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-white">Client Testimonials</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
             Here's what our clients have to say about working with us
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-4xl pt-12">
          <Carousel opts={{ loop: true }} className="w-full">
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index}>
                  <div className="p-1">
                    <Card className="bg-[#111111] border border-primary/30 rounded-lg">
                      <CardContent className="flex flex-col items-start justify-center p-6 md:p-10 space-y-6 text-left md:flex-row md:items-center md:space-y-0 md:space-x-8">
                        <Avatar className="w-20 h-20">
                          <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint="person photo" />
                          <AvatarFallback>{testimonial.fallback}</AvatarFallback>
                        </Avatar>
                        <div className="space-y-4">
                            <p className="text-lg font-medium text-muted-foreground">&quot;{testimonial.quote}&quot;</p>
                            <div className="pt-2">
                                <p className="font-semibold text-white">{testimonial.name}</p>
                                <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                                <div className="flex items-center gap-1 pt-2">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                                    ))}
                                </div>
                            </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-[-20px] top-1/2 -translate-y-1/2 fill-accent stroke-accent hidden md:flex bg-black border-accent hover:bg-accent hover:text-black rounded-full" />
            <CarouselNext className="absolute right-[-20px] top-1/2 -translate-y-1/2 fill-accent stroke-accent hidden md:flex bg-black border-accent hover:bg-accent hover:text-black rounded-full" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
