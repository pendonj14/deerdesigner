import React from "react";
import { ImageIcon } from "lucide-react";

export default function Testimonials() {
  return (
    <section className="relative py-24 px-6 md:px-12 lg:px-24 bg-[#11141a] overflow-hidden">
      {/* Noise Overlay (creates the distorted grain texture) */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none z-0 mix-blend-overlay"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
      ></div>

      <div className="relative z-10 max-w-[1200px] mx-auto">

        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-[#6b6a67] text-[10px] md:text-xs tracking-[0.25em] uppercase mb-4">
            TESTIMONIALS
          </h2>
          <h3 className="text-4xl md:text-[52px] font-serif font-normal italic text-white">
            Hear What Our Clients Have to Say
          </h3>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <button className="bg-[#b89572] text-[#11141a] px-8 py-[10px] rounded-full text-[10px] font-semibold tracking-[0.15em] uppercase transition-colors">
            FAMILY
          </button>
          <button className="bg-transparent border border-[#6b6a67] text-[#8e8d89] hover:border-[#b89572] hover:text-[#b89572] px-8 py-[10px] rounded-full text-[10px] font-semibold tracking-[0.15em] uppercase transition-colors">
            DIVORCE
          </button>
          <button className="bg-transparent border border-[#6b6a67] text-[#8e8d89] hover:border-[#b89572] hover:text-[#b89572] px-8 py-[10px] rounded-full text-[10px] font-semibold tracking-[0.15em] uppercase transition-colors">
            CHILD CUSTODY
          </button>
          <button className="bg-transparent border border-[#6b6a67] text-[#8e8d89] hover:border-[#b89572] hover:text-[#b89572] px-8 py-[10px] rounded-full text-[10px] font-semibold tracking-[0.15em] uppercase transition-colors">
            DOMESTIC VIOLENCE
          </button>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">

          {/* Card 1 */}
          <div className="bg-[#1c1f26]/30 border border-[#2a2d36] rounded-xl p-10 md:p-14 flex flex-col items-center text-center shadow-2xl backdrop-blur-s">
            {/* Quote Icon */}
            <div className="text-[#b89572] text-[80px] leading-[0] font-serif mb-12 h-[30px] opacity-80">
              ”
            </div>

            <p className="text-white/70 text-[20px] leading-relaxed font-['Cormorant_Garamond',_serif] italic mb-12 flex-grow">
              Autumn Osbourne offered top-notch counsel and legal support during a difficult, high-conflict divorce. My family wouldn't be where we are today without her. The entire Deer Designer Family Law team — from Autumn to paralegals to office staff — consistently goes above and beyond for their clients. I can't recommend Autumn and Deer Designer Family Law enough. Thank you!
            </p>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#d9d9d9] flex items-center justify-center">
                <ImageIcon className="w-5 h-5 text-[#6b6a67]" />
              </div>
              <div className="text-left">
                <h4 className="text-[#b89572] text-[11px] font-semibold tracking-[0.15em] uppercase mb-0.5">MARY</h4>
                <p className="text-[#6b6a67] text-[13px] font-['Cormorant_Garamond',_serif] italic">Placeholder</p>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-[#1c1f26]/30 border border-[#2a2d36] rounded-xl p-10 md:p-14 flex flex-col items-center text-center shadow-2xl backdrop-blur-s">
            {/* Quote Icon */}
            <div className="text-[#b89572] text-[80px] leading-[0] font-serif mb-12 h-[30px] opacity-80">
              ”
            </div>

            <p className="text-white/70 text-[20px] leading-relaxed font-['Cormorant_Garamond',_serif] italic mb-12 flex-grow">
              We highly recommend the legal services of attorney Buckley. Attorney Buckley has represented us in a very difficult family issue and we have been more than satisfied. The firm is extremely knowledgeable about family law and has consistently conducted themselves with the utmost professionalism. We would not think of going into a courtroom without them.
            </p>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#d9d9d9] flex items-center justify-center">
                <ImageIcon className="w-5 h-5 text-[#6b6a67]" />
              </div>
              <div className="text-left">
                <h4 className="text-[#b89572] text-[11px] font-semibold tracking-[0.15em] uppercase mb-0.5">DAVID AND PAM</h4>
                <p className="text-[#6b6a67] text-[13px] font-['Cormorant_Garamond',_serif] italic">Placeholder</p>
              </div>
            </div>
          </div>

        </div>

        {/* Carousel Indicators */}
        <div className="flex justify-center gap-2 mb-16">
          <div className="w-6 h-2 rounded-full bg-[#b89572]"></div>
          <div className="w-2 h-2 rounded-full bg-white/20"></div>
          <div className="w-2 h-2 rounded-full bg-white/20"></div>
        </div>

        {/* Button */}
        <div className="flex justify-center">
          <button className="bg-[#c2a485] hover:bg-[#b09477] transition-colors duration-300 text-[#4a3e35] font-sans font-semibold text-[10px] md:text-[11px] tracking-[0.2em] uppercase py-[16px] px-10 flex items-center justify-center gap-3 group">
            Read More Testimonials
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transform group-hover:translate-x-1 transition-transform">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>

      </div>
    </section>
  );
}
