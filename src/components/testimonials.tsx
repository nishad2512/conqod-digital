"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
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
  {
    quote: "Their attention to detail and creative solutions exceeded our expectations. Highly recommended!",
    name: "Emily White",
    title: "Marketing Director, Creative Co.",
    avatar: "https://placehold.co/100x100.png",
    fallback: "EW"
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-primary px-3 py-1 text-sm text-primary-foreground">Testimonials</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-accent">What Our Clients Say</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Hear from our satisfied clients about their experience working with us.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-4xl pt-12">
          <Carousel opts={{ loop: true }} className="w-full">
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index}>
                  <div className="p-1">
                    <Card className="bg-card">
                      <CardContent className="flex flex-col items-center justify-center p-6 md:p-10 space-y-4 text-center">
                        <p className="text-lg md:text-xl font-medium">&quot;{testimonial.quote}&quot;</p>
                        <div className="flex items-center gap-4 pt-4">
                          <Avatar>
                            <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint="person photo" />
                            <AvatarFallback>{testimonial.fallback}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-semibold text-accent">{testimonial.name}</p>
                            <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-[-50px] top-1/2 -translate-y-1/2 fill-accent stroke-accent hidden md:flex" />
            <CarouselNext className="absolute right-[-50px] top-1/2 -translate-y-1/2 fill-accent stroke-accent hidden md:flex" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
