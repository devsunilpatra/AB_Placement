import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Laptop, 
  Briefcase, 
  UserCheck, 
  FileText, 
  Globe, 
  Scale, 
  GraduationCap, 
  BarChart3,
  Heart,
  Building2,
  Users
} from "lucide-react";
import { PlaceHolderImages } from "@/app/lib/placeholder-images";

const services = [
  {
    icon: <Laptop className="h-10 w-10 text-primary" />,
    title: "IT & Tech Recruitment",
    desc: "Connecting skilled developers, architects, and project managers with Bhubaneswar's growing IT parks.",
    image: PlaceHolderImages?.find(i => i.id === "service-it")?.imageUrl
  },
  {
    icon: <Briefcase className="h-10 w-10 text-primary" />,
    title: "BFSI Sector Staffing",
    desc: "Expert recruitment for Banking, Financial Services, and Insurance roles across the region.",
    image: PlaceHolderImages?.find(i => i.id === "service-finance")?.imageUrl
  },
  {
    icon: <UserCheck className="h-10 w-10 text-primary" />,
    title: "Executive Search",
    desc: "Finding high-level leadership talent to drive strategy and growth for your organization.",
    image: "https://picsum.photos/seed/executive/600/400"
  },
  {
    icon: <FileText className="h-10 w-10 text-primary" />,
    title: "Resume & Portfolio Building",
    desc: "Professional resume writing that beats the ATS and captures recruiter attention.",
    image: "https://picsum.photos/seed/resume/600/400"
  },
  {
    icon: <GraduationCap className="h-10 w-10 text-primary" />,
    title: "Career Counseling",
    desc: "One-on-one sessions to map out your career path and identify skill gaps.",
    image: PlaceHolderImages?.find(i => i.id === "service-counseling")?.imageUrl
  },
  {
    icon: <Globe className="h-10 w-10 text-primary" />,
    title: "Pan-India Recruitment",
    desc: "Expanding your search beyond Bhubaneswar to top talent across the country.",
    image: "https://picsum.photos/seed/india/600/400"
  },
];

export default function ServicesPage() {
  return (
    <div className="py-16 flex flex-col gap-24">
      {/* Header */}
      <section className="container mx-auto px-4 text-center max-w-3xl space-y-6">
        <Badge variant="outline" className="text-secondary border-secondary">Our Expertise</Badge>
        <h1 className="text-5xl font-bold font-headline">Comprehensive Career & Hiring Solutions</h1>
        <p className="text-xl text-muted-foreground">
          Whether you are a job seeker looking for your next big break or an employer seeking top talent, Pathfinder Jobs offers specialized services tailored to your goals.
        </p>
      </section>

      {/* Services Grid */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <Card key={i} className="flex flex-col h-full overflow-hidden hover:shadow-2xl transition-all border-none group">
              <div className="relative h-56 w-full">
                <Image
                  src={s.image || "https://picsum.photos/seed/default/600/400"}
                  alt={s.title}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 p-3 bg-white/90 backdrop-blur shadow-lg rounded-xl">
                  {s.icon}
                </div>
              </div>
              <CardHeader className="flex-grow">
                <CardTitle className="text-2xl font-bold font-headline mb-2">{s.title}</CardTitle>
                <CardDescription className="text-base text-muted-foreground leading-relaxed">
                  {s.desc}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white transition-colors" asChild>
                  <Link href="/contact">Learn More</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Industry Focus */}
      <section className="bg-secondary/10 py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-bold">Industries We Serve</h2>
            <p className="text-lg text-muted-foreground">Tailored recruitment strategies for diverse market segments.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "IT & ITES", icon: <Laptop /> },
              { label: "Banking", icon: <BarChart3 /> },
              { label: "Healthcare", icon: <Heart /> },
              { label: "Legal", icon: <Scale /> },
              { label: "Manufacturing", icon: <Building2 /> },
              { label: "Education", icon: <GraduationCap /> },
              { label: "Hospitality", icon: <Users /> },
              { label: "Retail", icon: <Briefcase /> }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center gap-4 p-8 bg-white rounded-2xl shadow-sm border border-transparent hover:border-secondary transition-all">
                <div className="text-primary">{item.icon}</div>
                <span className="font-bold text-center">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recruitment Process */}
      <section className="container mx-auto px-4 py-12">
        <div className="bg-primary text-white p-12 md:p-20 rounded-[3rem] shadow-2xl relative overflow-hidden">
          <h2 className="text-4xl font-bold text-center mb-16 relative z-10">How We Work</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
            {[
              { step: "01", title: "Consultation", desc: "We understand your specific needs and goals." },
              { step: "02", title: "Sourcing", desc: "Using our vast network to find the right candidates." },
              { step: "03", title: "Screening", desc: "Rigorous interviews and skill assessments." },
              { step: "04", title: "Placement", desc: "Successful onboarding and follow-up." }
            ].map((step, i) => (
              <div key={i} className="space-y-4 text-center">
                <div className="text-6xl font-bold text-white/10">{step.step}</div>
                <h3 className="text-xl font-bold font-headline">{step.title}</h3>
                <p className="text-white/70">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="absolute top-1/2 left-0 w-full h-1 bg-white/5 -z-0 hidden md:block" />
        </div>
      </section>
    </div>
  );
}
