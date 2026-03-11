
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  CheckCircle2, 
  TrendingUp, 
  Users, 
  Building2, 
  ArrowRight, 
  Star, 
  Compass, 
  Bell, 
  Zap,
  Youtube,
  Twitter,
  Linkedin,
  Instagram
} from "lucide-react";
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
            <h1 className="text-5xl md:text-7xl font-bold leading-tight font-headline">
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

      {/* Social Impact Counters */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: <Youtube className="h-8 w-8 text-[#FF0000]" />, label: "Subscribers", count: "10K+", platform: "YouTube" },
            { icon: <Twitter className="h-8 w-8 text-[#1DA1F2]" />, label: "Followers", count: "5K+", platform: "Twitter" },
            { icon: <Linkedin className="h-8 w-8 text-[#0077B5]" />, label: "Followers", count: "25K+", platform: "LinkedIn" },
            { icon: <Instagram className="h-8 w-8 text-[#E4405F]" />, label: "Followers", count: "12K+", platform: "Instagram" }
          ].map((item, i) => (
            <Card key={i} className="border-none shadow-lg bg-white/50 backdrop-blur-sm hover:-translate-y-1 transition-all">
              <CardContent className="pt-8 pb-8 flex flex-col items-center text-center space-y-2">
                <div className="mb-2 p-3 bg-muted rounded-full">
                  {item.icon}
                </div>
                <div className="text-3xl font-bold font-headline text-primary">{item.count}</div>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{item.platform} {item.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="container mx-auto px-4 py-12">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <Badge variant="outline" className="text-primary border-primary">Excellence in Recruitment</Badge>
          <h2 className="text-4xl font-bold font-headline">Why Pathfinder Jobs?</h2>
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
              <h2 className="text-4xl font-bold font-headline">Our Core Expertise</h2>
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

      {/* Stay Updated Section */}
      <section className="container mx-auto px-4">
        <Card className="border-none bg-secondary/10 overflow-hidden rounded-[2rem] relative">
          <CardContent className="p-8 md:p-16 grid grid-cols-1 lg:grid-cols-2 items-center gap-12 relative z-10">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/20 text-secondary-foreground text-xs font-bold uppercase tracking-wider">
                <Zap className="h-3 w-3 fill-secondary" />
                Never Miss an Opportunity
              </div>
              <h2 className="text-4xl font-bold font-headline">Stay Updated on the Go</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Join our exclusive <strong>Pathfinder WhatsApp Community</strong> to receive instant job alerts, walk-in interview schedules, and career tips directly in your inbox.
              </p>
              <ul className="space-y-3">
                {[
                  "Daily Job Notifications in Bhubaneswar",
                  "Exclusive Walk-in Interview Alerts",
                  "Expert Tips for Resume & Interviews"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm font-medium">
                    <CheckCircle2 className="h-5 w-5 text-secondary shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button size="lg" className="bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold h-14 px-8 gap-2 rounded-xl text-lg shadow-lg" asChild>
                <a href="https://wa.me/your-group-link" target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .004 5.412.001 12.049a11.815 11.815 0 001.59 5.918L0 24l6.135-1.61a11.815 11.815 0 005.91 1.594h.005c6.637 0 12.05-5.414 12.056-12.048a11.82 11.82 0 00-3.526-8.412"/>
                  </svg>
                  Join WhatsApp Community
                </a>
              </Button>
            </div>
            <div className="relative hidden lg:flex justify-center items-center h-[300px]">
              <div className="absolute inset-0 bg-primary/5 rounded-full animate-pulse" />
              <div className="relative z-10 p-10 bg-white rounded-3xl shadow-2xl rotate-3">
                 <Bell className="h-24 w-24 text-primary" />
                 <div className="absolute -top-2 -right-2 h-8 w-8 bg-secondary rounded-full flex items-center justify-center animate-bounce">
                    <span className="text-white text-xs font-bold">1</span>
                 </div>
              </div>
              <div className="absolute bottom-4 right-10 p-6 bg-white rounded-2xl shadow-xl -rotate-6 border border-primary/10">
                 <Compass className="h-12 w-12 text-secondary" />
              </div>
            </div>
          </CardContent>
          <div className="absolute top-0 right-0 w-1/4 h-full bg-secondary/5 -skew-x-12 transform origin-top-right" />
        </Card>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 mb-20">
        <div className="bg-primary rounded-3xl p-12 md:p-20 text-white relative overflow-hidden text-center md:text-left">
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 items-center gap-12">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold leading-tight font-headline">Ready to Take the Next Step?</h2>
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
