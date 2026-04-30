import React from "react";
import { Users, Landmark, HeartHandshake, CircleDollarSign, Home, Receipt, FileText, ScrollText, ShieldAlert } from "lucide-react";

const areas = [
  { 
    icon: Users, 
    title: "DIVORCE & SEPARATION", 
    desc: "Steady, strategic guidance through divorce, with a focus on protecting your future at every stage." 
  },
  { 
    icon: Landmark, 
    title: "HIGH-ASSET DIVORCE", 
    desc: "Sophisticated representation for divorces involving substantial assets, complex finances, and long-term financial interests." 
  },
  { 
    icon: HeartHandshake, 
    title: "CHILD CUSTODY", 
    desc: "Thoughtful advocacy for parenting arrangements that protect your children and preserve what matters most." 
  },
  { 
    icon: CircleDollarSign, 
    title: "CHILD SUPPORT", 
    desc: "Clear, informed guidance on establishing, modifying, and enforcing child support with care and precision." 
  },
  { 
    icon: Home, 
    title: "PROPERTY DIVISION", 
    desc: "Strategic counsel for dividing assets and debts in a way that safeguards your financial future." 
  },
  { 
    icon: Receipt, 
    title: "SPOUSAL SUPPORT", 
    desc: "Experienced representation in alimony matters involving lifestyle, earning capacity, and long-term stability." 
  },
  { 
    icon: FileText, 
    title: "PRENUPTIAL AGREEMENTS", 
    desc: "Carefully crafted agreements designed to protect assets, set clear expectations, and support peace of mind." 
  },
  { 
    icon: ScrollText, 
    title: "ESTATE PLANNING", 
    desc: "Personalized estate planning services to help you protect your wishes, your assets, and the people you love." 
  },
  { 
    icon: ShieldAlert, 
    title: "DOMESTIC VIOLENCE", 
    desc: "Compassionate, decisive legal support when your safety, stability, and next steps cannot wait." 
  }
];

export default function PracticeAreas() {
  return (
    <section className="relative overflow-hidden py-24 bg-[#11141a] px-6 md:px-12 lg:px-24">
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-[#c5aa82] text-[10px] md:text-xs tracking-[0.25em] uppercase mb-4">
            Deer Designer Family Practice Areas
          </h2>
          <h3 className="text-[40px] md:text-[52px] font-serif font-normal text-white italic mb-4">
            Legal Guidance For Every Step Forward
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {areas.map((area, idx) => {
            const Icon = area.icon;
            return (
              <div 
                key={idx} 
                className="bg-[#1f2229]/60 border border-white/5 rounded-lg p-10 hover:bg-[#1f2229] hover:border-[#c5aa82]/20 transition-all duration-500 group flex flex-col h-full cursor-pointer font-['Cormorant_Garamond',_serif]"
              >
                <div className="text-[#c5aa82] mb-8">
                  <Icon strokeWidth={1} className="w-11 h-11" />
                </div>
                
                <h4 className="text-white text-[17px] tracking-[0.15em] uppercase mb-6 font-medium">
                  {area.title}
                </h4>
                
                <p className="text-white/60 text-[18px] leading-relaxed mb-10 flex-grow">
                  {area.desc}
                </p>
                
                <div className="text-[#c5aa82] text-[13px] tracking-[0.2em] uppercase flex items-center gap-3 group-hover:gap-5 transition-all duration-300 mt-auto font-bold">
                  <span>Learn More</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transform">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Decorative Bottom Blue Blur */}
      <div className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-[#1a233a] blur-[100px] rounded-full pointer-events-none z-0"></div>
    </section>
  );
}
