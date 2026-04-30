"use client";

import { Mail } from "lucide-react";

export default function Newsletter() {
  return (
    <>
      {/* Importing fonts to closely match the image.
        Cormorant Garamond for the elegant serif, Lato for the clean sans-serif.
      */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Lato:wght@300;400;700&display=swap');
        
        .font-serif-custom { font-family: 'Cormorant Garamond', serif; }
        .font-sans-custom { font-family: 'Lato', sans-serif; }
      `}} />

      {/* Main Newsletter Section */}
      <section className="bg-[#FCF9F2] py-20 px-6 md:px-12 lg:px-16 w-full flex items-center justify-center">
        <div className="max-w-[1300px] w-full grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-16 items-center">

          {/* Left Column: Text Content */}
          <div className="max-w-none pr-0 lg:pr-8">
            <p className="font-sans-custom text-[11px] md:text-xs tracking-[0.25em] text-gray-500 uppercase mb-4">
              Newsletter Signup
            </p>

            <h2 className="font-serif-custom text-4xl md:text-5xl lg:text-[54px] leading-tight text-[#2b2b29] mb-8 italic">
              Ex Files <span className="italic font-light">featuring</span>{' '}
              <span className="text-[#bfa182] not-italic">Pour Decisions</span>
            </h2>

            <ul className="font-serif-custom list-disc pl-5 space-y-2.5 text-black text-[18px] mb-8 marker:text-gray-400">
              <li className="pl-2">Stay up to date on changes in North Carolina law</li>
              <li className="pl-2">Get specialist legal insights to your most pressing family law questions</li>
              <li className="pl-2">Access exclusive guides and resources you won't find anywhere else</li>
            </ul>

            <p className="font-serif-custom text-[18px] italic text-black text-base leading-relaxed">
              And for a fun twist: don't miss our "Pour Decisions" section, featuring wine tips from our lawyer-wine specialist Deer Designer!
            </p>
          </div>

          {/* Right Column: Form */}
          <div className="w-full max-w-md lg:ml-auto">
            <form
              className="space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                alert('Subscription submitted!');
              }}
            >
              <div>
                <input
                  type="text"
                  placeholder="Enter your Name"
                  className="w-full px-5 py-3.5 border border-gray-200 rounded-sm focus:outline-none focus:border-[#bfa182] focus:ring-1 focus:ring-[#bfa182] bg-white placeholder-gray-400 font-serif-custom text-lg transition-all duration-200 shadow-sm"
                  required
                />
              </div>

              <div>
                <input
                  type="email"
                  placeholder="Enter your Email"
                  className="w-full px-5 py-3.5 border border-gray-200 rounded-sm focus:outline-none focus:border-[#bfa182] focus:ring-1 focus:ring-[#bfa182] bg-white placeholder-gray-400 font-serif-custom text-lg transition-all duration-200 shadow-sm"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#c2a485] hover:bg-[#b09477] transition-colors duration-300 text-[#4a3e35] font-sans-custom font-semibold text-sm tracking-[0.2em] uppercase py-4 mt-2 rounded-sm"
              >
                Subscribe Now
              </button>
            </form>
          </div>

        </div>
      </section>
    </>
  );
}
