import React from "react";
import { MapPin, Image as ImageIcon } from "lucide-react";

const locations = [
  {
    name: "DURHAM OFFICE",
    address1: "3511 Shannon Road Suite 150",
    address2: "Durham, NC, 27707"
  },
  {
    name: "CARY OFFICE",
    address1: "201 Shannon Oaks Circle Suite 100",
    address2: "Cary, NC, 27511"
  },
  {
    name: "WAKE FOREST OFFICE",
    address1: "1740 Heritage Center Drive Suite",
    address2: "202 Wake Forest, NC, 27587"
  },
  {
    name: "PITTSBORO OFFICE",
    address1: "27 Hillsboro Street Pittsboro,",
    address2: "NC, 27312"
  }
];

export default function Location() {
  return (
    <section className="bg-[#11141a] py-16 md:py-24 border-y border-[#c5aa82]/30 px-6">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 lg:divide-x divide-[#c5aa82]/20">
          
          {locations.map((loc, idx) => (
            <div key={idx} className="flex flex-col items-center text-center px-4 md:px-8 py-10 lg:py-0">
              
              {/* Icon */}
              <div className="w-[52px] h-[52px] rounded-full border-[1.5px] border-[#c5aa82] flex items-center justify-center mb-6 opacity-80">
                <MapPin className="w-5 h-5 text-[#c5aa82]" strokeWidth={1.5} />
              </div>

              {/* Title */}
              <h4 className="text-white text-[16px] md:text-[18px] font-serif uppercase tracking-[0.05em] mb-3">
                {loc.name}
              </h4>

              {/* Address */}
              <p className="text-white/60 text-[14px] md:text-[16px] font-['Cormorant_Garamond',_serif] leading-[1.6] mb-8">
                {loc.address1} <br />
                {loc.address2}
              </p>

              {/* Image Placeholder */}
              <div className="w-full aspect-[4/3] bg-[#f0f2f5] flex items-center justify-center mt-auto shadow-inner rounded-sm">
                {/* User can replace this block with <img src="/office1.png" className="w-full h-full object-cover" /> */}
                <ImageIcon className="w-20 h-20 text-[#69788a]" strokeWidth={1} />
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
