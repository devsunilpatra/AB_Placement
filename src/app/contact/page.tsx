"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  CheckCircle2, 
  Send,
  Linkedin,
  Facebook,
  Youtube
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";

export default function ContactPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    toast({
      title: "Inquiry Sent!",
      description: "Thank you for reaching out. A Pathfinder consultant will contact you within 24 hours.",
    });
  };

  return (
    <div className="py-16 container mx-auto px-4 flex flex-col gap-20">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="text-5xl font-bold font-headline">Let's Connect</h1>
        <p className="text-xl text-muted-foreground">
          Have questions about our services or looking to register your profile? Drop us a message below or visit our office in Bhubaneswar.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Contact Info */}
        <div className="lg:col-span-1 space-y-8">
          <Card className="border-none shadow-xl bg-primary text-white overflow-hidden">
            <CardHeader className="pb-2">
              <CardTitle className="text-2xl">Office Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              <div className="flex items-start gap-4">
                <MapPin className="h-6 w-6 text-secondary shrink-0" />
                <div>
                  <h4 className="font-bold">Address</h4>
                  <p className="text-white/80">Infocity Area, Patia, Bhubaneswar, Odisha 751024</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="h-6 w-6 text-secondary shrink-0" />
                <div>
                  <h4 className="font-bold">Phone</h4>
                  <p className="text-white/80">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="h-6 w-6 text-secondary shrink-0" />
                <div>
                  <h4 className="font-bold">Email</h4>
                  <p className="text-white/80">info@pathfinderjobs.in</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="h-6 w-6 text-secondary shrink-0" />
                <div>
                  <h4 className="font-bold">Business Hours</h4>
                  <p className="text-white/80">Mon - Sat: 10:00 AM - 6:00 PM</p>
                </div>
              </div>
            </CardContent>
            <div className="bg-white/10 p-6 flex justify-center gap-6">
              <a href="#" className="hover:text-secondary transition-colors"><Linkedin className="h-6 w-6" /></a>
              <a href="#" className="hover:text-secondary transition-colors"><Facebook className="h-6 w-6" /></a>
              <a href="#" className="hover:text-secondary transition-colors"><Youtube className="h-6 w-6" /></a>
            </div>
          </Card>

          <Card className="border-none shadow-lg bg-secondary/10">
            <CardHeader>
              <CardTitle className="text-lg">Looking for Jobs?</CardTitle>
              <CardDescription>Upload your resume directly to our candidate pool.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90">
                Register as Candidate
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          {isSubmitted ? (
            <Card className="h-full flex flex-col items-center justify-center p-12 text-center space-y-6 border-2 border-primary/20 bg-primary/5">
              <div className="h-20 w-20 bg-primary rounded-full flex items-center justify-center">
                <CheckCircle2 className="h-12 w-12 text-white" />
              </div>
              <h2 className="text-3xl font-bold font-headline">Message Received!</h2>
              <p className="text-xl text-muted-foreground max-w-md">
                We've received your inquiry. A member of our team will get back to you shortly.
              </p>
              <Button onClick={() => setIsSubmitted(false)} variant="outline">
                Send Another Message
              </Button>
            </Card>
          ) : (
            <Card className="border-none shadow-2xl p-4 md:p-8">
              <CardHeader className="px-0 pt-0 pb-8">
                <CardTitle className="text-3xl font-bold">Send an Inquiry</CardTitle>
                <CardDescription>Fill out the form below and we'll get back to you as soon as possible.</CardDescription>
              </CardHeader>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="John Doe" required className="h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="john@example.com" required className="h-12" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" placeholder="+91 00000 00000" className="h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input id="subject" placeholder="Job Inquiry / Corporate Hiring" className="h-12" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Your Message</Label>
                  <Textarea 
                    id="message" 
                    placeholder="Tell us more about what you're looking for..." 
                    className="min-h-[150px] text-lg" 
                    required 
                  />
                </div>
                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full h-14 text-lg font-bold gap-2"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                  <Send className="h-5 w-5" />
                </Button>
              </form>
            </Card>
          )}
        </div>
      </div>

      {/* Map Placeholder */}
      <section className="w-full h-[400px] rounded-3xl overflow-hidden shadow-xl bg-muted relative group">
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-primary/10 transition-colors group-hover:bg-primary/5">
          <MapPin className="h-16 w-16 text-primary mb-4" />
          <p className="text-xl font-bold">Interactive Map Loading...</p>
          <p className="text-muted-foreground">Find us at Patia, Infocity, Bhubaneswar</p>
        </div>
        <div className="absolute inset-0 grayscale opacity-20 pointer-events-none">
          <Image 
            src="https://picsum.photos/seed/map-placeholder/1200/400" 
            alt="Map location" 
            fill 
            className="object-cover"
          />
        </div>
      </section>
    </div>
  );
}
