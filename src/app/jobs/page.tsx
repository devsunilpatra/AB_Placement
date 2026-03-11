"use client";

import { useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { 
  Briefcase, 
  MapPin, 
  Clock, 
  Search, 
  Filter, 
  IndianRupee,
  ChevronRight,
  TrendingUp,
  Building2
} from "lucide-react";

const ALL_JOBS = [
  {
    id: 1,
    title: "Senior Java Developer",
    category: "IT & Software",
    location: "Infocity, Patia",
    type: "Full-time",
    salary: "₹8L - ₹12L PA",
    posted: "2 days ago",
    company: "Tech Mahindra (Partner Client)"
  },
  {
    id: 2,
    title: "Relationship Manager",
    category: "Banking & Finance",
    location: "Jayadev Vihar",
    type: "Full-time",
    salary: "₹4L - ₹6L PA",
    posted: "1 day ago",
    company: "HDFC Bank (Partner Client)"
  },
  {
    id: 3,
    title: "HR Executive",
    category: "HR & Admin",
    location: "Saheed Nagar",
    type: "Full-time",
    salary: "₹3L - ₹4.5L PA",
    posted: "3 days ago",
    company: "Fortune 500 Manufacturing"
  },
  {
    id: 4,
    title: "Sales Manager",
    category: "Marketing & Sales",
    location: "Janpath",
    type: "Full-time",
    salary: "₹5L - ₹8L PA + Incentives",
    posted: "5 days ago",
    company: "Leading Real Estate Firm"
  },
  {
    id: 5,
    title: "React Native Developer",
    category: "IT & Software",
    location: "Patia",
    type: "Contract",
    salary: "₹6L - ₹9L PA",
    posted: "Just now",
    company: "Innovative Tech Startup"
  },
  {
    id: 6,
    title: "Branch Operations Manager",
    category: "Banking & Finance",
    location: "Chandrasekharpur",
    type: "Full-time",
    salary: "₹7L - ₹10L PA",
    posted: "4 days ago",
    company: "ICICI Bank (Partner Client)"
  }
];

export default function JobsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const filteredJobs = ALL_JOBS.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         job.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "all" || job.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex flex-col gap-12 py-12 min-h-screen bg-muted/20">
      {/* Header Section */}
      <section className="container mx-auto px-4 text-center space-y-6 animate-in fade-in duration-1000">
        <Badge variant="secondary" className="bg-primary/10 text-primary border-none text-sm font-bold px-4 py-1">
          Explore Opportunities
        </Badge>
        <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tight">
          Current Job Openings in <span className="text-primary italic">Bhubaneswar</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Your next big career move starts here. Browse verified job listings from top corporate partners in Odisha.
        </p>
      </section>

      {/* Search & Filter Bar */}
      <section className="container mx-auto px-4 sticky top-20 z-40 animate-in slide-in-from-bottom-4 duration-700">
        <Card className="border-none shadow-xl bg-white/80 backdrop-blur-md p-4 md:p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 items-center">
            <div className="relative md:col-span-2">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder="Search by role or industry..." 
                className="pl-10 h-12 text-lg focus:ring-primary/20"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div>
              <Select onValueChange={setCategoryFilter} defaultValue="all">
                <SelectTrigger className="h-12 bg-background focus:ring-primary/20">
                  <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4" />
                    <SelectValue placeholder="All Categories" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="IT & Software">IT & Software</SelectItem>
                  <SelectItem value="Banking & Finance">Banking & Finance</SelectItem>
                  <SelectItem value="HR & Admin">HR & Admin</SelectItem>
                  <SelectItem value="Marketing & Sales">Marketing & Sales</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="hidden lg:block text-right">
              <p className="text-sm font-bold text-primary">
                {filteredJobs.length} Positions Available
              </p>
            </div>
          </div>
        </Card>
      </section>

      {/* Jobs Grid */}
      <section className="container mx-auto px-4 pb-20">
        {filteredJobs.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredJobs.map((job, idx) => (
              <Card 
                key={job.id} 
                className="group border-none shadow-lg hover:shadow-2xl transition-all duration-300 bg-white overflow-hidden animate-in slide-in-from-bottom-8"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="p-6 md:p-8 flex flex-col md:flex-row gap-6">
                  <div className="flex-grow space-y-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <Badge className="bg-primary/5 text-primary border-none font-bold uppercase tracking-wider text-[10px]">
                        {job.category}
                      </Badge>
                      <Badge variant="outline" className="text-xs font-medium border-primary/20 text-primary/80">
                        <Clock className="h-3 w-3 mr-1" /> {job.type}
                      </Badge>
                    </div>
                    <div className="space-y-1">
                      <CardTitle className="text-2xl font-bold font-headline group-hover:text-primary transition-colors">
                        {job.title}
                      </CardTitle>
                      <div className="flex items-center gap-2 text-muted-foreground font-medium">
                        <Building2 className="h-4 w-4" />
                        <span>{job.company}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-6 text-sm">
                      <div className="flex items-center gap-1.5 font-semibold text-muted-foreground">
                        <MapPin className="h-4 w-4 text-secondary" />
                        {job.location}
                      </div>
                      <div className="flex items-center gap-1.5 font-bold text-primary">
                        <IndianRupee className="h-4 w-4" />
                        {job.salary}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-row md:flex-col justify-between md:justify-center items-center gap-4 border-t md:border-t-0 md:border-l pt-4 md:pt-0 md:pl-8 border-dashed">
                    <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest text-center">
                      Posted <br className="hidden md:block" /> {job.posted}
                    </div>
                    <Button size="lg" asChild className="font-bold shadow-md hover:shadow-primary/20 group/btn">
                      <Link href="/contact" className="flex items-center gap-2">
                        Apply <ChevronRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 space-y-6 text-center animate-in zoom-in-95 duration-700">
            <div className="h-24 w-24 bg-muted rounded-full flex items-center justify-center">
              <Search className="h-12 w-12 text-muted-foreground opacity-20" />
            </div>
            <div className="space-y-2">
              <h3 className="text-3xl font-bold">No Jobs Found</h3>
              <p className="text-muted-foreground text-lg max-w-md">
                We couldn't find any roles matching your search criteria. Try a different keyword or category.
              </p>
            </div>
            <Button onClick={() => { setSearchQuery(""); setCategoryFilter("all"); }} variant="outline" className="border-2 font-bold px-8">
              Reset Filters
            </Button>
          </div>
        )}
      </section>

      {/* Featured Insight Section */}
      <section className="container mx-auto px-4 pb-20 animate-in fade-in duration-1000 delay-500">
        <Card className="bg-primary border-none overflow-hidden rounded-[2.5rem] shadow-2xl">
          <CardContent className="p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 text-white relative">
            <div className="space-y-6 relative z-10 max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold uppercase tracking-wider">
                <TrendingUp className="h-3 w-3" />
                Career Advice
              </div>
              <h2 className="text-3xl md:text-5xl font-bold font-headline leading-tight">Can't Find Your Role?</h2>
              <p className="text-xl text-white/80 leading-relaxed">
                We are constantly adding new vacancies. Register your profile today, and our recruitment specialists will notify you as soon as a matching opportunity arises.
              </p>
              <Button size="lg" variant="secondary" asChild className="font-bold h-14 px-8 text-lg rounded-xl shadow-xl transition-all active:scale-95">
                <Link href="/contact">Register Profile Now</Link>
              </Button>
            </div>
            <div className="hidden lg:flex justify-center items-center flex-1 relative z-10">
              <div className="relative h-64 w-64">
                <div className="absolute inset-0 bg-white/5 rounded-full animate-pulse" />
                <div className="absolute inset-6 border-4 border-secondary rounded-full flex items-center justify-center">
                   <Briefcase className="h-24 w-24 text-secondary rotate-6" />
                </div>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary/5 -skew-x-12 transform origin-top-right" />
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
