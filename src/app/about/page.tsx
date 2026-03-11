import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Compass, Target, Heart, Award, CheckCircle, Users, Building2 } from "lucide-react";
import { PlaceHolderImages } from "@/app/lib/placeholder-images";

export default function AboutPage() {
  const aboutImg = PlaceHolderImages?.find(img => img.id === "about-us") || {
    id: "about-us",
    description: "Team collaborating in a bright office space",
    imageUrl: "https://picsum.photos/seed/pathfinder-about/800/600",
    imageHint: "business meeting"
  };

  return (
    <div className="flex flex-col gap-24 py-16">
      {/* Intro Section */}
      <section className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <Badge className="bg-secondary/20 text-secondary-foreground hover:bg-secondary/30 text-base py-1 px-4">Our Story</Badge>
          <h1 className="text-5xl font-bold leading-tight font-headline">
            Navigating Careers in Bhubaneswar Since 2015
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Pathfinder Jobs was born out of a simple observation: the bridge between talent and opportunity in Odisha was often broken. We set out to fix that by providing a professional, technology-driven, yet deeply human recruitment experience.
          </p>
          <div className="space-y-4">
            {[
              "Founded by industry veterans with 20+ years of HR experience.",
              "Deep expertise in IT, Finance, and Hospitality sectors.",
              "Committed to transparent and ethical recruitment practices."
            ].map((text, i) => (
              <div key={i} className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-secondary shrink-0 mt-1" />
                <span className="text-lg font-medium">{text}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl">
          <Image
            src={aboutImg.imageUrl}
            alt={aboutImg.description}
            fill
            className="object-cover"
            data-ai-hint={aboutImg.imageHint}
          />
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-primary rounded-full -z-10" />
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-primary text-white py-24">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="space-y-6 p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
            <Target className="h-12 w-12 text-secondary" />
            <h2 className="text-3xl font-bold font-headline">Our Mission</h2>
            <p className="text-lg text-white/80 leading-relaxed">
              To empower every job seeker in Bhubaneswar with the tools and connections they need to find meaningful work, and to provide businesses with the human capital they need to thrive.
            </p>
          </div>
          <div className="space-y-6 p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
            <Heart className="h-12 w-12 text-secondary" />
            <h2 className="text-3xl font-bold font-headline">Our Vision</h2>
            <p className="text-lg text-white/80 leading-relaxed">
              To be the most trusted and innovative career navigation partner in Eastern India, recognized for transforming lives and strengthening organizations through superior talent matching.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-bold">The Pathfinder Values</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Our work is guided by these principles that ensure we deliver the best for our clients and candidates.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { icon: <Award className="h-10 w-10" />, title: "Integrity", desc: "Honesty and transparency in every interaction." },
            { icon: <Users className="h-10 w-10" />, title: "Collaboration", desc: "Working as a team to achieve the best results." },
            { icon: <Compass className="h-10 w-10" />, title: "Innovation", desc: "Always finding better ways to connect talent." },
            { icon: <Building2 className="h-10 w-10" />, title: "Commitment", desc: "Dedicated to the long-term success of our clients." }
          ].map((v, i) => (
            <Card key={i} className="text-center border-none shadow-md hover:shadow-xl transition-all">
              <CardContent className="pt-10 pb-10 space-y-4">
                <div className="mx-auto w-16 h-16 bg-background rounded-full flex items-center justify-center text-primary mb-2">
                  {v.icon}
                </div>
                <h3 className="text-xl font-bold font-headline">{v.title}</h3>
                <p className="text-muted-foreground">{v.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Recognition */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4 text-center space-y-8">
          <h2 className="text-3xl font-bold">Trusted by Thousands</h2>
          <div className="flex flex-wrap justify-center gap-12 opacity-60">
            <span className="text-2xl font-bold">ISO 9001 Certified</span>
            <span className="text-2xl font-bold">NASSCOM Member</span>
            <span className="text-2xl font-bold">LinkedIn Partner</span>
            <span className="text-2xl font-bold">Odisha HR Forum</span>
          </div>
        </div>
      </section>
    </div>
  );
}
