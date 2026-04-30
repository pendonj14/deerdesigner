import React from 'react';
import { Aboreto } from "next/font/google";

const aboreto = Aboreto({
  weight: "400",
  subsets: ["latin"],
});

/* Brand icons removed from lucide-react — using inline SVGs instead */
const FacebookIcon = ({ size = 13 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const LinkedinIcon = ({ size = 12 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const YoutubeIcon = ({ size = 13 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#15171c" />
  </svg>
);

export default function Header() {
  return (
    <header className={`w-full bg-[#15171c] ${aboreto.className} selection:bg-[#c5aa82] selection:text-[#15171c]`}>

      {/* Top Bar - Socials and Phone */}
      <div className="border-b border-[#292c34]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 h-[42px] flex justify-between items-center">

          {/* Social Icons */}
          <div className="flex gap-2.5">
            <a href="#" aria-label="Facebook" className="flex items-center justify-center w-[26px] h-[26px] rounded-full border border-[#c5aa82] text-[#c5aa82] hover:bg-[#c5aa82] hover:text-[#15171c] transition-colors duration-300">
              <FacebookIcon size={13} />
            </a>
            <a href="#" aria-label="LinkedIn" className="flex items-center justify-center w-[26px] h-[26px] rounded-full border border-[#c5aa82] text-[#c5aa82] hover:bg-[#c5aa82] hover:text-[#15171c] transition-colors duration-300">
              <LinkedinIcon size={12} />
            </a>
            <a href="#" aria-label="YouTube" className="flex items-center justify-center w-[26px] h-[26px] rounded-full border border-[#c5aa82] text-[#c5aa82] hover:bg-[#c5aa82] hover:text-[#15171c] transition-colors duration-300">
              <YoutubeIcon size={13} />
            </a>
          </div>

          {/* Phone Number */}
          <div className="text-[#c5aa82] text-[11px] tracking-[0.18em] uppercase">
            Call 919-626-9148
          </div>

        </div>
      </div>

      {/* Bottom Bar - Logo, Nav, CTA */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 h-[108px] flex justify-between items-center">

        {/* Logo Area */}
        <a href="/" className="block shrink-0">
          {/* Barebones placeholder: replace src with your actual logo asset path (e.g., /logo.png or /logo.svg) */}
          <img
            src="/logo.png"
            alt="Logo"
            className="h-[44px] w-auto object-contain"
          />
        </a>

        {/* Desktop Navigation */}
        {/* Changed from xl:flex to lg:flex and slightly reduced gap to ensure it shows on standard screens */}
        <nav className="hidden lg:flex items-center justify-center gap-5 xl:gap-9 text-[#c5aa82] text-[11px] tracking-[0.22em] uppercase mt-1 px-4">
          <a href="#" className="hover:text-white transition-colors duration-300 whitespace-nowrap">About</a>
          <a href="#" className="hover:text-white transition-colors duration-300 whitespace-nowrap">Family Law</a>
          <a href="#" className="hover:text-white transition-colors duration-300 whitespace-nowrap">Estate Planning</a>
          <a href="#" className="hover:text-white transition-colors duration-300 whitespace-nowrap">Testimonials</a>
          <a href="#" className="hover:text-white transition-colors duration-300 whitespace-nowrap">Resources</a>
          <a href="#" className="hover:text-white transition-colors duration-300 whitespace-nowrap">Contact</a>
        </nav>

        {/* CTA Button */}
        <button className="hidden md:block shrink-0 border border-[#c5aa82] text-[#c5aa82] px-6 xl:px-8 py-[14px] text-[10px] xl:text-[11px] tracking-[0.2em] uppercase hover:bg-[#c5aa82] hover:text-[#15171c] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#c5aa82] focus:ring-offset-2 focus:ring-offset-[#15171c]">
          Schedule A Consultation
        </button>

      </div>
    </header>
  );
}