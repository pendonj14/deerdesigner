import React from "react";
import Link from "next/link";
import { Aboreto } from "next/font/google";

const aboreto = Aboreto({
  weight: "400",
  subsets: ["latin"],
});

export default function Footer() {
  return (
    <footer className={`bg-[#11141a] pt-24 pb-8 px-6 md:px-12 lg:px-24 ${aboreto.className}`}>
      <div className="max-w-[1200px] mx-auto">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">

          {/* Brand & Social */}
          <div className="flex flex-col items-start">
            {/* The user can drop the white line-art logo here */}
            <img src="/logo2.png" alt="Deer Designer" className="h-40 mb-10 opacity-90 object-contain " />

            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-[#c5aa82] flex items-center justify-center hover:bg-[#c5aa82]/10 transition-colors group">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#c5aa82]">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-[#c5aa82] flex items-center justify-center hover:bg-[#c5aa82]/10 transition-colors group">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#c5aa82]">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-[#c5aa82] flex items-center justify-center hover:bg-[#c5aa82]/10 transition-colors group">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#c5aa82]">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z" />
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#c5aa82] text-[15px] uppercase tracking-[0.15em] mb-8">
              Quick Links
            </h4>
            <ul className="space-y-4">
              {['About Us', 'Blog', 'Testimonials', 'Resources', 'Contact', 'Schedule a Consultation'].map((link, idx) => (
                <li key={idx}>
                  <Link href="#" className="text-[#8e8d89] text-[13px] uppercase tracking-[0.05em] hover:text-[#c5aa82] transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Family Law */}
          <div>
            <h4 className="text-[#c5aa82] text-[15px] uppercase tracking-[0.15em] mb-8">
              Family Law
            </h4>
            <ul className="space-y-4">
              {[
                'Divorce', 'High-Asset Divorce', 'Child Custody', 'Child Support',
                'Property Division', 'Spousal Support', 'Prenuptial Agreements', 'Domestic Violence'
              ].map((link, idx) => (
                <li key={idx}>
                  <Link href="#" className="text-[#8e8d89] text-[13px] uppercase tracking-[0.05em] hover:text-[#c5aa82] transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Estate Planning */}
          <div>
            <h4 className="text-[#c5aa82] text-[15px] uppercase tracking-[0.15em] mb-8">
              Estate Planning
            </h4>
            <ul className="space-y-4">
              {['Will and Trust', 'Power of Attorney'].map((link, idx) => (
                <li key={idx}>
                  <Link href="#" className="text-[#8e8d89] text-[13px] uppercase tracking-[0.05em] hover:text-[#c5aa82] transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#2a2d36] pt-8 flex flex-col md:flex-row justify-between items-center gap-6">

          <div className="flex items-center gap-8 text-[#8e8d89] text-[11px] uppercase tracking-[0.1em]">
            <Link href="#" className="hover:text-[#c5aa82] transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-[#c5aa82] transition-colors">Disclaimer</Link>
          </div>

          <div className="text-[#8e8d89] text-[11px] uppercase tracking-[0.1em] text-center">
            &copy; Deer Designer Family Law, P.L.L.C.
          </div>

          <div className="text-[#8e8d89] text-[11px] uppercase tracking-[0.1em] text-center">
            Designed by Second Click Media
          </div>

        </div>

      </div>
    </footer>
  );
}
