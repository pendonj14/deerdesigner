import React from "react";

export default function Resources() {
  return (
    <section className="bg-[#FCF9F2] py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-[1000px] mx-auto text-center">
        
        {/* Heading */}
        <h2 className="text-[36px] md:text-[46px] font-serif font-normal italic text-[#2b2b29] mb-20">
          Close Attention To What You Need
        </h2>

        {/* Process Steps */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-14 mb-16">
          
          {/* Step 1 */}
          <div className="flex flex-col items-center">
            <div className="w-[80px] h-[80px] rounded-full bg-[#15171c] border-2 border-[#c5aa82] flex items-center justify-center mb-6">
              <span className="text-[#c5aa82] text-[22px] font-serif tracking-widest">01</span>
            </div>
            <span className="text-[#6b6a67] uppercase tracking-[0.15em] text-[15px] font-medium font-serif">CONSULT</span>
          </div>

          {/* Arrow */}
          <div className="hidden md:block text-[#6b6a67] mb-12 opacity-80">
            <svg width="50" height="20" viewBox="0 0 50 20" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M0 10h48M40 2l8 8-8 8"/>
            </svg>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col items-center">
            <div className="w-[80px] h-[80px] rounded-full bg-[#15171c] border-2 border-[#c5aa82] flex items-center justify-center mb-6">
              <span className="text-[#c5aa82] text-[22px] font-serif tracking-widest">02</span>
            </div>
            <span className="text-[#6b6a67] uppercase tracking-[0.15em] text-[15px] font-medium font-serif">MATCH</span>
          </div>

          {/* Arrow */}
          <div className="hidden md:block text-[#6b6a67] mb-12 opacity-80">
            <svg width="50" height="20" viewBox="0 0 50 20" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M0 10h48M40 2l8 8-8 8"/>
            </svg>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col items-center">
            <div className="w-[80px] h-[80px] rounded-full bg-[#15171c] border-2 border-[#c5aa82] flex items-center justify-center mb-6">
              <span className="text-[#c5aa82] text-[22px] font-serif tracking-widest">03</span>
            </div>
            <span className="text-[#6b6a67] uppercase tracking-[0.15em] text-[15px] font-medium font-serif">ADVOCATE</span>
          </div>

        </div>

        {/* Paragraphs */}
        <div className="space-y-6 text-[#6b6a67] text-[14px] md:text-[15.5px] leading-[1.85] font-serif mb-12 max-w-[850px] mx-auto text-center">
          <p>
            When you have your first consultation with our firm, you will personally speak with Deer Designer or another senior level attorney to tell your story. From there, you will work with one lawyer for the duration of your case. You will not get passed to a junior associate or be lost in the shuffle.
          </p>
          <p>
            We take care to match you with the attorney at our firm who can be of the most help in your unique situation. We respect that this is your life, and what happens now can have cascading effects in the future. We aim to ensure that you can face the future from a position of strength and hope.
          </p>
        </div>

        {/* Button */}
        <div className="flex justify-center">
          <button className="bg-[#c2a485] hover:bg-[#b09477] transition-colors duration-300 text-[#4a3e35] font-sans font-semibold text-[10px] md:text-[11px] tracking-[0.2em] uppercase py-[16px] px-10 flex items-center justify-center gap-3 group">
            Learn More About Us
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transform group-hover:translate-x-1 transition-transform">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </div>

      </div>
    </section>
  );
}
