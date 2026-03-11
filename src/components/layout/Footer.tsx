
import Link from "next/link";
import { Compass, Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-2">
            <Compass className="h-8 w-8 text-secondary" />
            <span className="font-headline text-2xl font-bold">Pathfinder Jobs</span>
          </Link>
          <p className="text-white/80 leading-relaxed">
            Empowering Bhubaneswar's career seekers and connecting top-tier talent with world-class organizations.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-secondary transition-colors"><Linkedin /></Link>
            <Link href="#" className="hover:text-secondary transition-colors"><Facebook /></Link>
            <Link href="#" className="hover:text-secondary transition-colors"><Twitter /></Link>
            <Link href="#" className="hover:text-secondary transition-colors"><Instagram /></Link>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-headline text-xl font-semibold">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link href="/about" className="hover:text-secondary transition-colors">About Us</Link></li>
            <li><Link href="/services" className="hover:text-secondary transition-colors">Services</Link></li>
            <li><Link href="/jobs" className="hover:text-secondary transition-colors">Job Openings</Link></li>
            <li><Link href="/contact" className="hover:text-secondary transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className="font-headline text-xl font-semibold">Our Services</h3>
          <ul className="space-y-2">
            <li><Link href="/services" className="hover:text-secondary transition-colors">IT Recruitment</Link></li>
            <li><Link href="/services" className="hover:text-secondary transition-colors">Banking & Finance</Link></li>
            <li><Link href="/services" className="hover:text-secondary transition-colors">Career Counseling</Link></li>
            <li><Link href="/services" className="hover:text-secondary transition-colors">Resume Building</Link></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className="font-headline text-xl font-semibold">Contact Us</h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-secondary shrink-0" />
              <span className="text-white/80">Infocity Area, Patia, Bhubaneswar, Odisha 751024</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-secondary shrink-0" />
              <span className="text-white/80">+91 98765 43210</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-secondary shrink-0" />
              <span className="text-white/80">info@pathfinderjobs.in</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="container mx-auto px-4 mt-16 pt-8 border-t border-white/10 text-center text-white/60 text-sm">
        <p>&copy; {currentYear} Pathfinder Jobs Bhubaneswar. All rights reserved. Designed for Excellence.</p>
      </div>
    </footer>
  );
}
