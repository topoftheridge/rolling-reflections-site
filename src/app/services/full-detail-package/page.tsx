import type { Metadata } from "next";
import Link from "next/link";
import { Check, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Complete Detail Package | Rolling Reflections Mobile Detailing",
  description: "Complete mobile detail package — full interior & exterior for Philadelphia & South Jersey. Rolling Reflections. Starting at $200.",
};

export default function FullDetailPackagePage() {
  return (
    <section className="relative py-16 lg:py-24 bg-dark">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-10 w-72 h-72 bg-primary rounded-full blur-3xl" />
      </div>
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Complete Detail Package</h1>
          <p className="text-primary font-bold text-xl">Starting at $200</p>
          <p className="text-gray-400 mt-2">Most vehicles fall between $200–$320 depending on size and condition.</p>
        </div>

        <p className="text-gray-300 text-lg leading-relaxed mb-10">
          The Rolling Reflections full treatment — inside and out. Full exterior hand car wash including complete cleaning of wheels, tires, wheel wells, and door jambs. Bug, tar, and tree sap removal. Power wash and foam coverage. Clay bar paint decontamination. Compound scratch removal. Full exterior polish. Full wax applied and removed by hand. Chrome, grill, tailpipes, and emblems polished. Interior fully vacuumed, floor mats shampooed, all carpeting and upholstery steam cleaned and shampooed, door panels and headliner cleaned, leather conditioned, dashboard and all trim detailed, all windows and mirrors spotless. Tires dressed for high luster. Only professional-grade products used throughout.
        </p>

        <h2 className="text-2xl font-bold text-white mb-6">Exterior — What&apos;s Included</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          {[
            "Full exterior hand car wash",
            "Complete wheel, tire & wheel well cleaning",
            "Door jamb cleaning",
            "Bug, tar & tree sap removal",
            "Power wash & full foam coverage",
            "Clay bar paint decontamination",
            "Scratch compounding on exterior",
            "Full exterior machine polish",
            "Full wax application — removed by hand",
            "Chrome, grill, tailpipes & emblem polishing",
            "Tire dressing for high luster",
          ].map((item) => (
            <div key={item} className="flex items-start gap-2 text-gray-300">
              <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold text-white mb-6">Interior — What&apos;s Included</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          {[
            "Complete interior vacuum",
            "Floor mat removal & shampooing",
            "Full carpet & upholstery steam cleaning & shampooing",
            "Stain & odor removal — including pet accidents",
            "Door panel & compartment cleaning",
            "Headliner cleaning",
            "Dashboard, instruments, knobs & trim detailing",
            "Leather cleaning & conditioning (if applicable)",
            "Air vent Q-Tip detailing",
            "All windows & vanity mirrors left spotless",
          ].map((item) => (
            <div key={item} className="flex items-start gap-2 text-gray-300">
              <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/get-quote" className="inline-flex items-center justify-center bg-primary text-black font-bold px-8 py-4 rounded-lg hover:bg-primary-dark transition text-lg">
            Get Your Exact Quote
          </Link>
          <a href="tel:+12675951128" className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur text-white font-bold px-8 py-4 rounded-lg hover:bg-white/20 transition border border-white/20 text-lg">
            <Phone className="w-5 h-5" /> Call (267) 595-1128
          </a>
        </div>

        <div className="mt-20 pt-12 border-t border-white/10">
          <h3 className="text-xl font-bold text-white mb-6 text-center">Explore Our Other Services</h3>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
            <Link href="/services/interior-detailing" className="text-gray-400 hover:text-primary transition text-lg">Interior Detailing →</Link>
            <Link href="/services/exterior-detailing" className="text-gray-400 hover:text-primary transition text-lg">Exterior Detailing →</Link>
            <Link href="/services/paint-protection" className="text-gray-400 hover:text-primary transition text-lg">Paint Enhancement &amp; Protection →</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
