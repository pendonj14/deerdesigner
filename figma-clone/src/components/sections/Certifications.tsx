import React from "react";

export default function Certifications() {
  return (
    <section className="bg-[#FCF9F2] py-20 px-6 md:px-12 lg:px-24 w-full flex items-center justify-center">
      <div className="max-w-[1200px] w-full grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-12 lg:gap-20 items-center">

        {/* Left Column: Badge Image */}
        <div className="flex justify-center lg:justify-end w-full pr-20">
          {/* Barebones placeholder for the board certified badge asset */}
          <img
            src="/certification.png"
            alt="Board Certified Badge"
            className="w-[80%] max-w-[380px] lg:w-full object-contain filter drop-shadow-lg"
          />
        </div>

        {/* Right Column: Text Content */}
        <div className="max-w-2xl">
          <h3 className="text-[38px] md:text-[46px] leading-[1.2] font-serif mb-8 text-[#2b2b29]">
            <span className="italic font-light">Caring Representation Led By</span><br />
            <span className="text-[#bfa182] font-normal">Board-Certified Specialists</span>
          </h3>

          <div className="space-y-6 text-[#6b6a67] text-[15px] md:text-[16px] leading-[1.85] font-serif mb-10">
            <p>
              When you are facing a divorce or another family law challenge in the Triangle area, it can seem like the world is falling apart around you. At Deer Designer Family Law, P.L.L.C., we understand the turmoil you are going through, and we are committed to guiding you toward the best resolution possible.
            </p>
            <p>
              Our team of attorneys is led by Gray Deer Designer and Autumn Osbourne, both specialists with a board certification in family law from the North Carolina State Board of Legal Specialization, and includes other board-certified family law specialists as well. You can count on our depth of experience and dedication to excellence to help you through this difficult time.
            </p>
          </div>

          <button className="bg-[#c2a485] hover:bg-[#b09477] transition-colors duration-300 text-[#4a3e35] font-sans font-semibold text-[10px] md:text-[11px] tracking-[0.2em] uppercase py-[18px] px-8 flex items-center justify-center gap-3 w-full md:w-auto">
            What Does It Mean To Be A Certified Family Law Specialist?
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transform group-hover:translate-x-1 transition-transform">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>

      </div>
    </section>
  );
}
