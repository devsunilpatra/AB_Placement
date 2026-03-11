
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, TrendingUp, Users, Building2, ArrowRight, Star, Compass } from "lucide-react";
import { PlaceHolderImages } from "@/app/lib/placeholder-images";

export default function Home() {
  const heroImg = PlaceHolderImages?.find(img => img.id === "hero-bg") || {
    id: "hero-bg",
    description: "Professional modern office building in Bhubaneswar",
    imageUrl: "https://picsum.photos/seed/pathfinder-hero/1200/800",
    imageHint: "modern office"
  };

  const partners = [
    "TCS", "Wipro", "Infosys", "Tech Mahindra", "HDFC Bank", "Axis Bank", 
    "Apollo Hospitals", "Reliance", "Tata Steel", "Mindtree"
  ];

  return (
    <div className="flex flex-col gap-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-background">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-8 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/20 text-secondary-foreground text-sm font-semibold border border-secondary/30">
              <Star className="h-4 w-4 fill-secondary" />
              <span>Bhubaneswar's Trusted Job Partner</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Find Your <span className="text-primary italic underline decoration-secondary decoration-4">Dream Path</span> to Career Success
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Pathfinder Jobs Bhubaneswar connects high-potential candidates with top-tier employers. From resume building to final placement, we guide you every step of the way.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild className="text-lg px-8 h-14">
                <Link href="/services">Explore Services</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-lg px-8 h-14 border-2">
                <Link href="/contact">Post Your Resume</Link>
              </Button>
            </div>
            <div className="flex items-center gap-6 pt-4 grayscale opacity-70">
              <p className="text-sm font-semibold text-nowrap">PARTNERS WITH:</p>
              <div className="flex gap-4 overflow-hidden">
                <span className="text-xl font-headline font-bold">TCS</span>
                <span className="text-xl font-headline font-bold">WIPRO</span>
                <span className="text-xl font-headline font-bold">HDFC</span>
              </div>
            </div>
          </div>
          <div className="relative h-[500px] lg:h-[600px] rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
            <Image
              src={heroImg.imageUrl}
              alt={heroImg.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImg.imageHint}
            />
            <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md p-6 rounded-xl shadow-lg flex justify-between items-center">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">500+</div>
                <div className="text-xs text-muted-foreground uppercase font-bold">Jobs Filled</div>
              </div>
              <div className="h-10 w-px bg-muted" />
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">120+</div>
                <div className="text-xs text-muted-foreground uppercase font-bold">Corporates</div>
              </div>
              <div className="h-10 w-px bg-muted" />
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">98%</div>
                <div className="text-xs text-muted-foreground uppercase font-bold">Success Rate</div>
              </div>
            </div>
          </div>
        </div>
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform origin-top-right -z-0" />
      </section>

      {/* Partner Marquee Section */}
      <section className="py-12 border-y bg-white/50 backdrop-blur-sm overflow-hidden whitespace-nowrap">
        <div className="container mx-auto px-4 mb-6">
          <p className="text-center text-sm font-bold uppercase tracking-widest text-muted-foreground">Trusted by Leading Organizations</p>
        </div>
        <div className="flex animate-marquee">
          {[...partners, ...partners].map((partner, i) => (
            <div key={i} className="flex items-center justify-center px-12 text-3xl font-headline font-bold text-muted-foreground/40 hover:text-primary/60 transition-colors cursor-default">
              {partner}
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="container mx-auto px-4 py-12">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <Badge variant="outline" className="text-primary border-primary">Excellence in Recruitment</Badge>
          <h2 className="text-4xl font-bold">Why Pathfinder Jobs?</h2>
          <p className="text-lg text-muted-foreground">We aren't just consultants; we are career architects. Our deep roots in Bhubaneswar allow us to understand the local market like no other.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <Users className="h-10 w-10 text-secondary" />,
              title: "Candidate First Approach",
              desc: "We focus on your aspirations first, ensuring we match you with a role you'll love."
            },
            {
              icon: <TrendingUp className="h-10 w-10 text-secondary" />,
              title: "Career Growth Coaching",
              desc: "Expert guidance on market trends, salary negotiation, and long-term career planning."
            },
            {
              icon: <Building2 className="h-10 w-10 text-secondary" />,
              title: "Top Corporate Network",
              desc: "Exclusive access to non-advertised vacancies in Bhubaneswar's leading companies."
            }
          ].map((item, i) => (
            <Card key={i} className="border-none shadow-xl hover:shadow-2xl transition-shadow bg-white/50 backdrop-blur-sm">
              <CardContent className="pt-10 pb-10 space-y-4">
                <div className="bg-background w-16 h-16 rounded-2xl flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold font-headline">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Service Highlights */}
      <section className="bg-primary/5 py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="space-y-4 max-w-2xl">
              <h2 className="text-4xl font-bold">Our Core Expertise</h2>
              <p className="text-lg text-muted-foreground">We specialize in various sectors, providing end-to-end recruitment solutions tailored to specific industry needs.</p>
            </div>
            <Button variant="link" asChild className="text-primary text-lg group">
              <Link href="/services" className="flex items-center gap-2">
                View All Services <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "IT & Software", color: "bg-blue-500" },
              { title: "Banking & Finance", color: "bg-emerald-500" },
              { title: "Healthcare", color: "bg-rose-500" },
              { title: "Manufacturing", color: "bg-amber-500" }
            ].map((service, i) => (
              <div key={i} className="group relative h-64 rounded-xl overflow-hidden shadow-lg cursor-pointer">
                <Image
                  src={`https://picsum.photos/seed/serv-${i}/600/400`}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6">
                  <h3 className="text-white text-xl font-bold font-headline">{service.title}</h3>
                  <div className="h-1 w-0 bg-secondary transition-all group-hover:w-full mt-2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 mb-20">
        <div className="bg-primary rounded-3xl p-12 md:p-20 text-white relative overflow-hidden text-center md:text-left">
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 items-center gap-12">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">Ready to Take the Next Step?</h2>
              <p className="text-xl text-white/80">Connect with our consultants today and explore the vast opportunities waiting for you in Bhubaneswar and beyond.</p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" variant="secondary" asChild className="font-bold h-14 px-8">
                  <Link href="/contact">Get Started Now</Link>
                </Button>
                <div className="flex items-center gap-2 text-sm font-semibold text-white/90 justify-center md:justify-start">
                  <CheckCircle2 className="h-5 w-5 text-secondary" />
                  Free Career Consultation
                </div>
              </div>
            </div>
            <div className="hidden md:flex justify-center">
              <div className="relative w-80 h-80">
                <div className="absolute inset-0 border-4 border-secondary rounded-full animate-pulse" />
                <div className="absolute inset-4 border-2 border-white/20 rounded-full" />
                <div className="absolute inset-10 bg-white/10 rounded-full backdrop-blur-sm flex items-center justify-center">
                  <Compass className="h-24 w-24 text-secondary rotate-12" />
                </div>
              </div>
            </div>
          </div>
          {/* Decorative Circle */}
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-secondary/20 rounded-full blur-3xl" />
        </div>
      </section>
    </div>
  );
}
