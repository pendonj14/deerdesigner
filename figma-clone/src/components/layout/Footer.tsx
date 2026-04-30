import Link from "next/link";
import { MapPin, Phone, Mail, Share2, Camera, Briefcase } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark text-light/80 pt-16 pb-8 px-4 md:px-8 border-t-4 border-primary">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        {/* Brand */}
        <div>
          <div className="text-3xl font-serif font-bold text-white mb-6">
            DEER<span className="text-primary">DESIGNER</span>
          </div>
          <p className="mb-6 leading-relaxed">
            Dedicated to providing exceptional legal representation with integrity and commitment to our clients' success.
          </p>
          <div className="flex items-center gap-4">
            <Link href="#" className="w-10 h-10 rounded-full bg-light/10 flex items-center justify-center hover:bg-primary text-white transition-colors"><Share2 className="w-5 h-5" /></Link>
            <Link href="#" className="w-10 h-10 rounded-full bg-light/10 flex items-center justify-center hover:bg-primary text-white transition-colors"><Camera className="w-5 h-5" /></Link>
            <Link href="#" className="w-10 h-10 rounded-full bg-light/10 flex items-center justify-center hover:bg-primary text-white transition-colors"><Briefcase className="w-5 h-5" /></Link>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xl font-serif font-semibold text-white mb-6 uppercase tracking-wider relative inline-block">
            Quick Links
            <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-primary"></span>
          </h4>
          <ul className="space-y-3">
            <li><Link href="#" className="hover:text-primary transition-colors flex items-center gap-2"><span className="text-primary">▸</span> About Firm</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors flex items-center gap-2"><span className="text-primary">▸</span> Practice Areas</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors flex items-center gap-2"><span className="text-primary">▸</span> Our Attorneys</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors flex items-center gap-2"><span className="text-primary">▸</span> Recent News</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors flex items-center gap-2"><span className="text-primary">▸</span> Contact Us</Link></li>
          </ul>
        </div>

        {/* Practice Areas */}
        <div>
          <h4 className="text-xl font-serif font-semibold text-white mb-6 uppercase tracking-wider relative inline-block">
            Practice Areas
            <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-primary"></span>
          </h4>
          <ul className="space-y-3">
            <li><Link href="#" className="hover:text-primary transition-colors flex items-center gap-2"><span className="text-primary">▸</span> Corporate Law</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors flex items-center gap-2"><span className="text-primary">▸</span> Real Estate</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors flex items-center gap-2"><span className="text-primary">▸</span> Family Law</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors flex items-center gap-2"><span className="text-primary">▸</span> Criminal Defense</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors flex items-center gap-2"><span className="text-primary">▸</span> Personal Injury</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-xl font-serif font-semibold text-white mb-6 uppercase tracking-wider relative inline-block">
            Contact Us
            <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-primary"></span>
          </h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
              <span>123 Legal Avenue, Suite 400<br />New York, NY 10001</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-primary shrink-0" />
              <span>(555) 123-4567</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-primary shrink-0" />
              <span>info@deerdesigner.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-light/10 pt-8 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} Deer Designer Law Firm. All rights reserved.</p>
      </div>
    </footer>
  );
}
