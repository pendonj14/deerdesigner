import { PhoneCall, FileText, Scale } from "lucide-react";

const steps = [
  {
    icon: PhoneCall,
    title: "Free Consultation",
    desc: "Discuss your case with our experts to understand your legal options and best strategies.",
  },
  {
    icon: FileText,
    title: "Case Strategy",
    desc: "We thoroughly investigate your situation and build a customized, robust legal strategy.",
  },
  {
    icon: Scale,
    title: "Resolution",
    desc: "Aggressive representation in negotiations or court to achieve the best possible outcome.",
  }
];

export default function Process() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-primary uppercase tracking-widest mb-4">How It Works</h2>
          <h3 className="text-4xl font-serif font-bold mb-6 text-dark">Our Legal Process</h3>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-light border-t-2 border-dashed border-primary/30 -z-10"></div>

          {steps.map((step, idx) => (
            <div key={idx} className="text-center bg-white">
              <div className="w-24 h-24 mx-auto bg-light rounded-full flex items-center justify-center mb-6 shadow-md border-4 border-white relative">
                <step.icon className="w-10 h-10 text-primary" />
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-dark text-white rounded-full flex items-center justify-center font-bold">
                  {idx + 1}
                </div>
              </div>
              <h4 className="text-2xl font-serif font-bold text-dark mb-4">{step.title}</h4>
              <p className="text-dark/70 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
