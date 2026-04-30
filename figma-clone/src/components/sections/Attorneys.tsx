import React from "react";

const attorneys = [
  {
    name: "Deer Designer",
    role: "Managing Partner",
    // Placeholder image, user will provide actual asset
    image: "/att1.png"
  },
  {
    name: "Amanda C. Knight",
    role: "Partner",
    image: "/att2.png"
  },
  {
    name: "Autumn D. Osbourne",
    role: "Partner",
    image: "/att3.png"
  }
];

export default function Attorneys() {
  return (
    <section className="bg-[#FCF9F2] py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-[1100px] mx-auto">

        {/* Header section */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-[52px] font-serif font-normal italic text-[#2b2b29] mb-6">
            Meet Our Partners
          </h2>
          <p className="text-[#6b6a67] text-[15px] md:text-[17px] leading-[1.8] font-serif max-w-[700px] mx-auto">
            Get to know the experienced leaders guiding our firm with strength, strategy, and a commitment to exceptional client service.
          </p>
        </div>

        {/* Attorneys Grid */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          {attorneys.map((attorney, idx) => (
            <div
              key={idx}
              className="relative rounded-xl overflow-hidden h-[360px] w-[300px] shadow-lg group cursor-pointer"
            >
              {/* Background Image */}
              <img
                src={attorney.image}
                alt={attorney.name}
                className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${idx < 2 ? 'grayscale' : ''}`}
              />

              {/* Gradient Overlay for Text Readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80"></div>

              {/* Text Info */}
              <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 text-left">
                <h4 className="text-white uppercase tracking-[0.15em] text-[15px] md:text-[16px] mb-2 font-serif font-medium">
                  {attorney.name}
                </h4>
                <p className="text-[#c5aa82] italic font-serif text-[15px] md:text-[16px]">
                  {attorney.role}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Button */}
        <div className="mt-16 flex justify-center">
          <button className="bg-[#c2a485] hover:bg-[#b09477] transition-colors duration-300 text-[#4a3e35] font-sans font-semibold text-[10px] md:text-[11px] tracking-[0.2em] uppercase py-[18px] px-10 flex items-center justify-center gap-3 group">
            Meet All Attorneys
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transform group-hover:translate-x-1 transition-transform">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>

      </div>
    </section>
  );
}
