
import Link from "next/link";
import { GraduationCap, Facebook, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Identity */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <GraduationCap className="h-10 w-10 text-accent" />
              <div>
                <h3 className="font-headline font-bold text-2xl leading-none">MA AL-FALAAH</h3>
                <p className="text-xs text-blue-100/70 tracking-widest uppercase">Al-Falaah Connect</p>
              </div>
            </div>
            <p className="text-blue-100 text-sm leading-relaxed">
              Leading the way in holistic Islamic education, character building, and academic excellence since 1995.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="hover:text-accent transition-colors"><Facebook className="h-5 w-5" /></Link>
              <Link href="#" className="hover:text-accent transition-colors"><Twitter className="h-5 w-5" /></Link>
              <Link href="#" className="hover:text-accent transition-colors"><Instagram className="h-5 w-5" /></Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-headline font-bold text-lg mb-6 border-b border-blue-100/20 pb-2">Quick Links</h4>
            <ul className="space-y-3 text-sm text-blue-100">
              <li><Link href="/#about" className="hover:text-accent transition-colors">School Profile</Link></li>
              <li><Link href="/#programs" className="hover:text-accent transition-colors">Academic Programs</Link></li>
              <li><Link href="/#news" className="hover:text-accent transition-colors">Latest News</Link></li>
              <li><Link href="/#admissions" className="hover:text-accent transition-colors">Admissions Guide</Link></li>
              <li><Link href="/#contact" className="hover:text-accent transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* For Students */}
          <div>
            <h4 className="font-headline font-bold text-lg mb-6 border-b border-blue-100/20 pb-2">For Students</h4>
            <ul className="space-y-3 text-sm text-blue-100">
              <li><Link href="#" className="hover:text-accent transition-colors">Student Portal</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">Learning Management</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">Digital Library</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">Extracurriculars</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">Alumni Network</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-headline font-bold text-lg mb-6 border-b border-blue-100/20 pb-2">Get in Touch</h4>
            <ul className="space-y-4 text-sm text-blue-100">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-accent shrink-0" />
                <span>Jl. Pendidikan No. 45, Kebon Jeruk, Jakarta Barat, 11530</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-accent shrink-0" />
                <span>+62 21 555 0123</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-accent shrink-0" />
                <span>info@alfalaah-connect.sch.id</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-blue-100/10 text-center text-xs text-blue-100/50">
          <p>© {new Date().getFullYear()} MA AL-FALAAH. All rights reserved. Designed for Excellence.</p>
        </div>
      </div>
    </footer>
  );
}
