import React from 'react';

export default function Hero() {
  return (
    <section className="relative h-[650px] flex items-center justify-center overflow-hidden bg-[#15171c]">
      {/* Background Image Placeholder */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
        style={{ backgroundImage: 'url("/hero.png")' }}
      >
        {/* Dark overlay to ensure text readability */}
        <div className="absolute inset-0 bg-[#15171c]/60"></div>
        <div className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-[#1a233a] blur-[100px] rounded-full pointer-events-none z-0"></div>

      </div>

      {/* Side Decorative Arcs */}
      {/* Left Arc */}
      <div className="absolute top-1/2 -translate-y-1/2 -left-[30vw] w-[40vw] h-[120vh] rounded-[50%] border border-[#c5aa82]/30 bg-[#15171c]/30 pointer-events-none z-0 hidden md:block" />
      {/* Right Arc */}
      <div className="absolute top-1/2 -translate-y-1/2 -right-[30vw] w-[40vw] h-[120vh] rounded-[50%] border border-[#c5aa82]/30 bg-[#15171c]/30 pointer-events-none z-0 hidden md:block" />

      {/* Content Card */}
      <div className="relative z-10 w-[92%] max-w-[850px] rounded-xl border border-white/20 bg-white/5 backdrop-blur-s px-6 py-12 md:px-14 md:py-16 text-center shadow-2xl">
        <h1 className="text-4xl md:text-[70px] font-normal text-white mb-6 leading-tight font-['Cormorant_Garamond',_serif]">
          <span className="italic">Your Future</span> <span className="text-[#c5aa82]">Starts Here</span>
        </h1>

        <p className="text-white/90 text-[15px] md:text-[20px] mb-8 leading-relaxed max-w-[650px] mx-auto font-['Cormorant_Garamond',_serif]">
          Divorce &amp; Family Law Attorneys Serving Durham, Raleigh, Cary, the Triangle,
          and Throughout North Carolina.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 text-[#c5aa82] text-[10px] md:text-xs tracking-[0.2em] uppercase mb-10">
          <span>★</span>
          <span>Led by Board Certified Specialists in Family Law</span>
          <span>★</span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5">
          <a href="tel:9196269148" className="w-full sm:w-auto bg-[#c5aa82] text-[#15171c] hover:bg-white px-8 py-[14px] text-[11px] tracking-[0.2em] uppercase transition-colors duration-300 flex items-center justify-center gap-2 group">
            Call Now
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transform group-hover:translate-x-1 transition-transform duration-300">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <button className="w-full sm:w-auto border border-white text-white hover:bg-white/10 px-8 py-[14px] text-[11px] tracking-[0.2em] uppercase transition-colors duration-300 focus:outline-none">
            Schedule A Consultation
          </button>
        </div>
      </div>
    </section>
  );
}
