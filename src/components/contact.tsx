import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Twitter, Facebook, Linkedin, Instagram } from "lucide-react";
import Link from "next/link";

export default function Contact() {
  return (
    <section id="contact" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter text-white md:text-4xl/tight">Get in Touch</h2>
          <p className="mx-auto max-w-[600px] text-muted-foreground md:text-lg/relaxed">
            Ready to start your project? Reach out to us for a free consultation
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3">
            <Card className="bg-black/50 border border-primary/30 p-6 sm:p-8 rounded-xl">
              <CardContent className="p-0">
                <h3 className="text-2xl font-bold text-white mb-6">Send us a Message</h3>
                <form className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-medium text-muted-foreground">Name</Label>
                    <Input id="name" placeholder="Your Name" className="bg-black/50 border border-primary/30 rounded-lg" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-muted-foreground">Email</Label>
                      <Input id="email" type="email" placeholder="your@email.com" className="bg-black/50 border border-primary/30 rounded-lg" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-sm font-medium text-muted-foreground">Phone</Label>
                      <Input id="phone" type="tel" placeholder="Your Phone Number" className="bg-black/50 border border-primary/30 rounded-lg" />
                    </div>
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="company" className="text-sm font-medium text-muted-foreground">Company</Label>
                    <Input id="company" placeholder="Your Company" className="bg-black/50 border border-primary/30 rounded-lg" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-sm font-medium text-muted-foreground">Message</Label>
                    <Textarea id="message" placeholder="How can we help you?" className="min-h-[120px] bg-black/50 border border-primary/30 rounded-lg" />
                  </div>
                  <Button type="submit" className="w-full bg-accent/90 hover:bg-accent/80 text-accent-foreground scale-100 hover:scale-110 transition-all duration-300 rounded-lg text-base py-6">Send Message</Button>
                </form>
              </CardContent>
            </Card>
          </div>
          <div className="lg:col-span-2 flex flex-col justify-between gap-8">
            <Card className="bg-black/50 border border-primary/30 p-6 sm:p-8 rounded-xl">
              <CardContent className="p-0">
                <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
                <div className="space-y-6 flex flex-col items-center">
                  <div className="flex items-start gap-4">
                    <div className="bg-[#1C1C1C] p-3 rounded-full">
                      <Mail className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">Email</h4>
                      <p className="text-muted-foreground">www.conqod@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                     <div className="bg-[#1C1C1C] p-3 rounded-full">
                      <Phone className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">Phone</h4>
                      <p className="text-muted-foreground">+91 9605263959</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                     <div className="bg-[#1C1C1C] p-3 rounded-full">
                      <MapPin className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">Location</h4>
                      <p className="text-muted-foreground">MALAPPURAM, KERALA, INDIA</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
             <Card className="bg-black/50 border border-primary/30 p-6 sm:p-8 rounded-xl">
              <CardContent className="p-0 flex flex-col items-center">
                <h3 className="text-2xl font-bold text-white mb-6">Follow Us</h3>
                <div className="flex items-center gap-4">
                  <Link href="#" className="bg-[#1C1C1C] p-3 rounded-full text-white hover:bg-accent hover:text-accent-foreground transition-colors">
                    <Twitter className="h-5 w-5" />
                  </Link>
                  <Link href="#" className="bg-[#1C1C1C] p-3 rounded-full text-white hover:bg-accent hover:text-accent-foreground transition-colors">
                    <Facebook className="h-5 w-5" />
                  </Link>
                   <Link href="#" className="bg-[#1C1C1C] p-3 rounded-full text-white hover:bg-accent hover:text-accent-foreground transition-colors">
                    <Linkedin className="h-5 w-5" />
                  </Link>
                   <Link href="#" className="bg-[#1C1C1C] p-3 rounded-full text-white hover:bg-accent hover:text-accent-foreground transition-colors">
                    <Instagram className="h-5 w-5" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
