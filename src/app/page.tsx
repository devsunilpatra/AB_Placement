"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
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
  Instagram,
  GraduationCap,
  Clock,
  BookOpen,
  Mail,
  ShieldCheck,
  Send,
  Briefcase,
  Quote
} from "lucide-react";
import { PlaceHolderImages } from "@/app/lib/placeholder-images";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const heroImg = PlaceHolderImages?.find(img => img.id === "hero-bg") || {
    id: "hero-bg",
    description: "Professional modern office building in Bhubaneswar",
    imageUrl: "https://picsum.photos/seed/pathfinder-hero/1200/800",
    imageHint: "modern office"
  };

  const applyImg = PlaceHolderImages?.find(img => img.id === "job-application") || {
    id: "job-application",
    description: "A professional candidate applying for a job opportunity",
    imageUrl: "https://picsum.photos/seed/pathfinder-apply/800/600",
    imageHint: "job application"
  };

  const partners = [
    "TCS", "Wipro", "Infosys", "Tech Mahindra", "HDFC Bank", "Axis Bank", 
    "Apollo Hospitals", "Reliance", "Tata Steel", "Mindtree"
  ];

  const courses = [
    {
      id: "course-resume",
      title: "Mastering Resumes",
      duration: "4 Weeks",
      desc: "Learn to build ATS-friendly resumes that grab the attention of top recruiters in the IT and BFSI sectors.",
      icon: <BookOpen className="h-5 w-5" />
    },
    {
      id: "course-interview",
      title: "Interview Excellence",
      duration: "2 Weeks",
      desc: "Mock interviews, body language coaching, and techniques to handle tough HR questions with confidence.",
      icon: <Users className="h-5 w-5" />
    },
    {
      id: "course-softskills",
      title: "Soft Skills Workshop",
      duration: "3 Weeks",
      desc: "Enhance your communication, emotional intelligence, and professional etiquette for the corporate world.",
      icon: <GraduationCap className="h-5 w-5" />
    }
  ];

  const teamMembers = [
    {
      id: "team-leader",
      name: "Sandeep Mohanty",
      role: "Founder & CEO",
      bio: "Recruitment veteran with 15+ years experience in the Eastern India job market."
    },
    {
      id: "team-consultant",
      name: "Priyanka Dash",
      role: "Head of Tech Recruitment",
      bio: "Specializing in scaling IT teams for startups and established tech giants in Bhubaneswar."
    },
    {
      id: "team-coach",
      name: "Amitav Sahoo",
      role: "Senior Career Coach",
      bio: "Dedicated to transforming candidate profiles through personalized coaching sessions."
    }
  ];

  const testimonials = [
    {
      id: "testimonial-1",
      name: "Siddharth Patnaik",
      role: "Software Engineer at TCS",
      avatarId: "avatar-1",
      quote: "Pathfinder Jobs was a game-changer for me. Their interview coaching sessions helped me land my dream role at TCS within just 3 weeks of registration.",
      rating: 5
    },
    {
      id: "testimonial-2",
      name: "Anjali Mishra",
      role: "Relationship Manager at HDFC Bank",
      avatarId: "avatar-2",
      quote: "The personalized career counseling I received here was exceptional. They truly understand the Bhubaneswar banking sector better than anyone else.",
      rating: 5
    },
    {
      id: "testimonial-3",
      name: "Rakesh Jena",
      role: "Operations Manager",
      avatarId: "avatar-3",
      quote: "I highly recommend their Resume Mastering course. It made my profile stand out, and I started getting calls from top corporates almost immediately.",
      rating: 5
    }
  ];

  const blogs = [
    {
      id: "blog-1",
      title: "Top 5 IT Skills in Demand in Bhubaneswar (2025)",
      date: "Oct 12, 2024",
      desc: "Discover the technology stacks that are driving recruitment in Odisha's booming IT parks.",
      imgId: "blog-1"
    },
    {
      id: "blog-2",
      title: "How to Crack Your First Banking Interview",
      date: "Oct 08, 2024",
      desc: "Essential tips and common questions for landing a role in the BFSI sector in Eastern India.",
      imgId: "blog-2"
    },
    {
      id: "blog-3",
      title: "Resume Writing: Beyond the Basics",
      date: "Sep 28, 2024",
      desc: "Learn how to optimize your resume for ATS while maintaining a professional appeal for recruiters.",
      imgId: "blog-3"
    }
  ];

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    toast({
      title: "Application Sent!",
      description: "We've received your application. Our team will review it and get back to you.",
    });
    (e.target as HTMLFormElement).reset();
  };

  // Structured Data for SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RecruitmentAgency",
    "name": "Pathfinder Jobs Bhubaneswar",
    "image": heroImg.imageUrl,
    "@id": "https://pathfinderjobs.in",
    "url": "https://pathfinderjobs.in",
    "telephone": "+919876543210",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Infocity Area, Patia",
      "addressLocality": "Bhubaneswar",
      "postalCode": "751024",
      "addressRegion": "Odisha",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 20.3533,
      "longitude": 85.8266
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "10:00",
      "closes": "18:00"
    },
    "sameAs": [
      "https://www.linkedin.com/company/pathfinderjobs",
      "https://www.youtube.com/@pathfinderjobs",
      "https://www.instagram.com/pathfinderjobs"
    ]
  };

  return (
    <div className="flex flex-col gap-20 overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-background animate-in fade-in duration-1000">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-8 max-w-2xl animate-in slide-in-from-left-8 duration-1000 delay-150">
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
              <Button size="lg" asChild className="text-lg px-8 h-14 shadow-lg hover:shadow-primary/20 transition-all">
                <Link href="/services">Explore Services</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-lg px-8 h-14 border-2 hover:bg-muted transition-all">
                <Link href="/contact">Post Your Resume</Link>
              </Button>
            </div>
          </div>
          <div className="relative h-[500px] lg:h-[600px] rounded-2xl overflow-hidden shadow-2xl border-8 border-white animate-in zoom-in-95 duration-1000 delay-300">
            <Image
              src={heroImg.imageUrl}
              alt={heroImg.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImg.imageHint}
            />
            <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md p-6 rounded-xl shadow-lg flex justify-between items-center animate-in slide-in-from-bottom-8 duration-700 delay-700">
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
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform origin-top-right -z-0" />
      </section>

      {/* Partner Marquee Section */}
      <section className="py-12 border-y bg-white/50 backdrop-blur-sm overflow-hidden whitespace-nowrap animate-in fade-in duration-1000 delay-500">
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
      <section className="container mx-auto px-4 animate-in slide-in-from-bottom-8 duration-1000 delay-700">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: <Youtube className="h-8 w-8 text-[#FF0000]" />, label: "Subscribers", count: "10K+", platform: "YouTube" },
            { icon: <Twitter className="h-8 w-8 text-[#1DA1F2]" />, label: "Followers", count: "5K+", platform: "Twitter" },
            { icon: <Linkedin className="h-8 w-8 text-[#0077B5]" />, label: "Followers", count: "25K+", platform: "LinkedIn" },
            { icon: <Instagram className="h-8 w-8 text-[#E4405F]" />, label: "Followers", count: "12K+", platform: "Instagram" }
          ].map((item, i) => (
            <Card key={i} className="border-none shadow-lg bg-white/50 backdrop-blur-sm hover:-translate-y-2 transition-all duration-300">
              <CardContent className="pt-8 pb-8 flex flex-col items-center text-center space-y-2">
                <div className="mb-2 p-3 bg-muted rounded-full group-hover:bg-primary/10 transition-colors">
                  {item.icon}
                </div>
                <div className="text-3xl font-bold font-headline text-primary">{item.count}</div>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{item.platform} {item.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Our Courses Section */}
      <section className="container mx-auto px-4 py-12 animate-in fade-in duration-1000 delay-200">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
          <div className="space-y-4 max-w-2xl">
            <Badge variant="outline" className="text-primary border-primary">Upskill for Success</Badge>
            <h2 className="text-4xl font-bold font-headline">Bridge Your Skill Gap</h2>
            <p className="text-lg text-muted-foreground">Beyond placement, we empower you with the professional skills needed to thrive in today's competitive landscape.</p>
          </div>
          <Button variant="link" asChild className="text-primary text-lg group">
            <Link href="/services" className="flex items-center gap-2">
              View All Courses <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>

        <div className="mb-12 bg-secondary/10 border-l-4 border-secondary p-6 rounded-r-2xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm animate-in slide-in-from-right-8 duration-700 delay-500">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-secondary/20 rounded-full flex items-center justify-center text-secondary">
              <ShieldCheck className="h-8 w-8" />
            </div>
            <div>
              <h3 className="text-2xl font-bold font-headline">100% Job Guarantee</h3>
              <p className="text-muted-foreground font-medium">Get Placed Within 1-2 Months of Course Completion!</p>
            </div>
          </div>
          <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold h-12 px-8 rounded-xl shadow-md transition-all active:scale-95" asChild>
            <Link href="/contact">Apply Now</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {courses.map((course, idx) => {
            const img = PlaceHolderImages?.find(i => i.id === course.id);
            return (
              <Card key={course.id} className={`overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all group flex flex-col animate-in slide-in-from-bottom-8 duration-700`} style={{ animationDelay: `${idx * 150 + 700}ms` }}>
                <div className="relative h-48 w-full overflow-hidden">
                  <Image 
                    src={img?.imageUrl || "https://picsum.photos/seed/course/600/400"} 
                    alt={img?.description || course.title} 
                    fill 
                    className="object-cover transition-transform group-hover:scale-105 duration-500"
                    data-ai-hint={img?.imageHint}
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur p-2 rounded-lg shadow-sm">
                    {course.icon}
                  </div>
                </div>
                <CardHeader>
                  <div className="flex justify-between items-center mb-2">
                    <CardTitle className="text-xl font-bold font-headline">{course.title}</CardTitle>
                    <Badge variant="secondary" className="flex gap-1 items-center">
                      <Clock className="h-3 w-3" /> {course.duration}
                    </Badge>
                  </div>
                  <CardDescription className="text-muted-foreground leading-relaxed">
                    {course.desc}
                  </CardDescription>
                </CardHeader>
                <CardContent className="mt-auto">
                  <Button variant="default" className="w-full bg-primary hover:bg-primary/90 text-white font-bold h-11 transition-all active:scale-[0.98]" asChild>
                    <Link href="/contact">Join Now</Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Apply for a Job Section */}
      <section className="container mx-auto px-4 py-12 animate-in slide-in-from-bottom-12 duration-1000 delay-300">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center bg-white rounded-[2.5rem] overflow-hidden shadow-2xl">
          <div className="p-8 md:p-16 space-y-8 animate-in slide-in-from-left-8 duration-700 delay-500">
            <div className="space-y-4">
              <Badge className="bg-primary/10 text-primary border-none text-sm font-bold px-4 py-1">Quick Application</Badge>
              <h2 className="text-4xl font-bold font-headline">Apply for Your Dream Job</h2>
              <p className="text-lg text-muted-foreground">
                Take the first step towards your career goals. Fill out the form below and our recruitment experts will find the best match for your profile in Bhubaneswar.
              </p>
            </div>

            <form onSubmit={handleApplySubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="apply-name">Full Name</Label>
                <Input id="apply-name" placeholder="John Doe" required className="h-12 focus:ring-primary/20" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="apply-email">Email Address</Label>
                <Input id="apply-email" type="email" placeholder="john@example.com" required className="h-12 focus:ring-primary/20" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="apply-phone">Phone Number</Label>
                <Input id="apply-phone" placeholder="+91 00000 00000" required className="h-12 focus:ring-primary/20" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="apply-role">Preferred Job Role</Label>
                <Select required>
                  <SelectTrigger id="apply-role" className="h-12 bg-background focus:ring-primary/20">
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="it-software">IT & Software Engineering</SelectItem>
                    <SelectItem value="banking-finance">Banking & Finance</SelectItem>
                    <SelectItem value="hr-admin">HR & Administration</SelectItem>
                    <SelectItem value="marketing-sales">Marketing & Sales</SelectItem>
                    <SelectItem value="operations-mgmt">Operations & Management</SelectItem>
                    <SelectItem value="healthcare">Healthcare & Medical</SelectItem>
                    <SelectItem value="customer-support">Customer Support / BPO</SelectItem>
                    <SelectItem value="other">Other / General</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="md:col-span-2 pt-4">
                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full h-14 text-lg font-bold gap-2 shadow-lg hover:shadow-primary/20 transition-all"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Submit Application"}
                  <Send className="h-5 w-5" />
                </Button>
              </div>
            </form>
          </div>
          <div className="relative h-[400px] lg:h-full min-h-[500px] hidden md:block animate-in fade-in duration-1000 delay-700">
            <Image
              src={applyImg.imageUrl}
              alt={applyImg.description}
              fill
              className="object-cover"
              data-ai-hint={applyImg.imageHint}
            />
            <div className="absolute inset-0 bg-primary/20 backdrop-blur-[2px]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-white space-y-4 p-8">
              <div className="h-20 w-20 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
                <Briefcase className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-3xl font-bold font-headline">Your Future Starts Here</h3>
              <p className="font-medium text-white/90">Join 500+ professionals placed in 2024</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel Section */}
      <section className="bg-primary/5 py-24 overflow-hidden animate-in fade-in duration-1000">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4 animate-in slide-in-from-bottom-8 duration-700">
            <Badge variant="outline" className="text-primary border-primary">Candidate Stories</Badge>
            <h2 className="text-4xl font-bold font-headline text-foreground">What Our Candidates Say</h2>
            <p className="text-lg text-muted-foreground">Real stories from professionals who found their dream careers through Pathfinder Jobs Bhubaneswar.</p>
          </div>

          <div className="relative max-w-5xl mx-auto animate-in zoom-in-95 duration-1000 delay-300">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-4">
                {testimonials.map((t) => {
                  const avatar = PlaceHolderImages?.find(img => img.id === t.avatarId);
                  return (
                    <CarouselItem key={t.id} className="pl-4 md:basis-1/2 lg:basis-1/3 py-8">
                      <Card className="h-full border-none shadow-xl bg-white relative pt-8 flex flex-col hover:shadow-2xl transition-all">
                        <div className="absolute -top-6 left-8">
                          <div className="bg-secondary p-3 rounded-2xl shadow-lg">
                            <Quote className="h-6 w-6 text-secondary-foreground" />
                          </div>
                        </div>
                        <CardContent className="space-y-6 pt-4 flex-grow flex flex-col">
                          <div className="flex gap-1">
                            {[...Array(t.rating)].map((_, i) => (
                              <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                          <p className="text-lg italic text-muted-foreground leading-relaxed flex-grow">
                            "{t.quote}"
                          </p>
                          <div className="flex items-center gap-4 border-t pt-6 mt-4">
                            <Avatar className="h-12 w-12 border-2 border-primary/10">
                              <AvatarImage src={avatar?.imageUrl} alt={t.name} />
                              <AvatarFallback>{t.name[0]}</AvatarFallback>
                            </Avatar>
                            <div>
                              <h4 className="font-bold text-foreground line-clamp-1">{t.name}</h4>
                              <p className="text-xs font-medium text-primary uppercase tracking-wider line-clamp-1">{t.role}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </CarouselItem>
                  );
                })}
              </CarouselContent>
              <div className="hidden md:block">
                <CarouselPrevious className="absolute -left-12 top-1/2 -translate-y-1/2 h-12 w-12 border-2 text-primary hover:bg-primary hover:text-white transition-all" />
                <CarouselNext className="absolute -right-12 top-1/2 -translate-y-1/2 h-12 w-12 border-2 text-primary hover:bg-primary hover:text-white transition-all" />
              </div>
            </Carousel>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="container mx-auto px-4 py-12 animate-in fade-in duration-1000">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4 animate-in slide-in-from-bottom-8 duration-700">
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
            <Card key={i} className="border-none shadow-xl hover:shadow-2xl transition-all bg-white/50 backdrop-blur-sm animate-in slide-in-from-bottom-8 duration-700" style={{ animationDelay: `${i * 150 + 400}ms` }}>
              <CardContent className="pt-10 pb-10 space-y-4">
                <div className="bg-background w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-transform hover:rotate-6">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold font-headline">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Latest Blogs Section */}
      <section className="container mx-auto px-4 py-24 animate-in fade-in duration-1000">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="space-y-4 max-w-2xl">
            <Badge variant="outline" className="text-primary border-primary">Resources & Insights</Badge>
            <h2 className="text-4xl font-bold font-headline">Latest From Our Blog</h2>
            <p className="text-lg text-muted-foreground">Expert advice, market trends, and career tips to keep you ahead in the competition.</p>
          </div>
          <Button variant="outline" className="border-2 font-bold px-8 h-12 hover:bg-muted transition-all" asChild>
            <Link href="/contact">Explore All Articles</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((post, idx) => {
            const blogImg = PlaceHolderImages?.find(img => img.id === post.imgId);
            return (
              <Card key={post.id} className="group overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all flex flex-col animate-in slide-in-from-bottom-8 duration-700" style={{ animationDelay: `${idx * 150 + 300}ms` }}>
                <div className="relative h-56 w-full overflow-hidden">
                  <Image 
                    src={blogImg?.imageUrl || "https://picsum.photos/seed/blog/600/400"} 
                    alt={post.title} 
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    data-ai-hint={blogImg?.imageHint}
                  />
                  <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                    {post.date}
                  </div>
                </div>
                <CardHeader className="space-y-4">
                  <CardTitle className="text-xl font-bold font-headline group-hover:text-primary transition-colors line-clamp-2 leading-tight">
                    {post.title}
                  </CardTitle>
                  <CardDescription className="line-clamp-3 text-muted-foreground leading-relaxed">
                    {post.desc}
                  </CardDescription>
                </CardHeader>
                <CardContent className="mt-auto">
                  <Button variant="link" className="p-0 h-auto text-primary font-bold group/btn flex items-center gap-2" asChild>
                    <Link href="/contact">
                      Read Full Article 
                      <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Our Team Section */}
      <section className="bg-muted/30 py-24 animate-in fade-in duration-1000">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4 animate-in slide-in-from-bottom-8 duration-700">
            <Badge variant="outline" className="text-primary border-primary">Our Leadership</Badge>
            <h2 className="text-4xl font-bold font-headline">Meet the Career Navigators</h2>
            <p className="text-lg text-muted-foreground">Our team of experts is dedicated to helping you find the right path and the right talent.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {teamMembers.map((member, idx) => {
              const img = PlaceHolderImages?.find(i => i.id === member.id);
              return (
                <div key={member.id} className="flex flex-col items-center text-center group animate-in slide-in-from-bottom-8 duration-700" style={{ animationDelay: `${idx * 200 + 400}ms` }}>
                  <div className="relative w-64 h-80 rounded-2xl overflow-hidden mb-6 shadow-xl grayscale group-hover:grayscale-0 transition-all duration-700">
                    <Image 
                      src={img?.imageUrl || "https://picsum.photos/seed/team/400/500"} 
                      alt={member.name} 
                      fill 
                      className="object-cover"
                      data-ai-hint={img?.imageHint}
                    />
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3 translate-y-20 group-hover:translate-y-0 transition-all duration-500">
                      <Button size="icon" variant="secondary" className="rounded-full shadow-lg h-10 w-10 hover:bg-primary hover:text-white transition-all"><Linkedin className="h-5 w-5" /></Button>
                      <Button size="icon" variant="secondary" className="rounded-full shadow-lg h-10 w-10 hover:bg-primary hover:text-white transition-all"><Mail className="h-5 w-5" /></Button>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold font-headline">{member.name}</h3>
                  <p className="text-primary font-bold mb-4">{member.role}</p>
                  <p className="text-muted-foreground max-w-xs">{member.bio}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stay Updated Section */}
      <section className="container mx-auto px-4 animate-in slide-in-from-bottom-12 duration-1000 delay-200">
        <Card className="border-none bg-secondary/10 overflow-hidden rounded-[2rem] relative hover:shadow-2xl transition-all duration-500">
          <CardContent className="p-8 md:p-16 grid grid-cols-1 lg:grid-cols-2 items-center gap-12 relative z-10">
            <div className="space-y-6 animate-in slide-in-from-left-8 duration-700 delay-500">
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
                  <li key={i} className="flex items-center gap-3 text-sm font-medium animate-in slide-in-from-left-4 duration-500" style={{ animationDelay: `${i * 100 + 800}ms` }}>
                    <CheckCircle2 className="h-5 w-5 text-secondary shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button size="lg" className="bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold h-14 px-8 gap-2 rounded-xl text-lg shadow-lg transition-all active:scale-95" asChild>
                <a href="https://wa.me/your-group-link" target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .004 5.412.001 12.049a11.815 11.815 0 001.59 5.918L0 24l6.135-1.61a11.815 11.815 0 005.91 1.594h.005c6.637 0 12.05-5.414 12.056-12.048a11.82 11.82 0 00-3.526-8.412"/>
                  </svg>
                  Join WhatsApp Community
                </a>
              </Button>
            </div>
            <div className="relative hidden lg:flex justify-center items-center h-[300px] animate-in zoom-in-95 duration-1000 delay-700">
              <div className="absolute inset-0 bg-primary/5 rounded-full animate-pulse" />
              <div className="relative z-10 p-10 bg-white rounded-3xl shadow-2xl rotate-3 transition-transform hover:rotate-0 duration-500">
                 <Bell className="h-24 w-24 text-primary" />
                 <div className="absolute -top-2 -right-2 h-8 w-8 bg-secondary rounded-full flex items-center justify-center animate-bounce">
                    <span className="text-white text-xs font-bold">1</span>
                 </div>
              </div>
              <div className="absolute bottom-4 right-10 p-6 bg-white rounded-2xl shadow-xl -rotate-6 border border-primary/10 transition-transform hover:rotate-0 duration-500 delay-100">
                 <Compass className="h-12 w-12 text-secondary" />
              </div>
            </div>
          </CardContent>
          <div className="absolute top-0 right-0 w-1/4 h-full bg-secondary/5 -skew-x-12 transform origin-top-right" />
        </Card>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 mb-20 animate-in slide-in-from-bottom-12 duration-1000">
        <div className="bg-primary rounded-3xl p-12 md:p-20 text-white relative overflow-hidden text-center md:text-left shadow-2xl">
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 items-center gap-12">
            <div className="space-y-6 animate-in slide-in-from-left-8 duration-700 delay-300">
              <h2 className="text-4xl md:text-5xl font-bold leading-tight font-headline">Ready to Take the Next Step?</h2>
              <p className="text-xl text-white/80">Connect with our consultants today and explore the vast opportunities waiting for you in Bhubaneswar and beyond.</p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" variant="secondary" asChild className="font-bold h-14 px-8 shadow-xl transition-all active:scale-95">
                  <Link href="/contact">Get Started Now</Link>
                </Button>
                <div className="flex items-center gap-2 text-sm font-semibold text-white/90 justify-center md:justify-start">
                  <CheckCircle2 className="h-5 w-5 text-secondary" />
                  Free Career Consultation
                </div>
              </div>
            </div>
            <div className="hidden md:flex justify-center animate-in zoom-in-75 duration-1000 delay-500">
              <div className="relative w-80 h-80">
                <div className="absolute inset-0 border-4 border-secondary rounded-full animate-pulse" />
                <div className="absolute inset-4 border-2 border-white/20 rounded-full" />
                <div className="absolute inset-10 bg-white/10 rounded-full backdrop-blur-sm flex items-center justify-center">
                  <Compass className="h-24 w-24 text-secondary rotate-12 transition-transform hover:rotate-45 duration-700" />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-secondary/20 rounded-full blur-3xl" />
        </div>
      </section>
    </div>
  );
}
