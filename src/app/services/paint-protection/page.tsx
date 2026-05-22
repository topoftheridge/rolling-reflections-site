import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Paint Enhancement & Protection | Rolling Reflections Mobile Detailing",
  description: "Paint correction, wax, compound buff, engine detail and more. Mobile service in Philadelphia & South Jersey. Rolling Reflections.",
};

export default function PaintProtectionPage() {
  return (
    <section className="relative py-16 lg:py-24 bg-dark">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-10 w-72 h-72 bg-primary rounded-full blur-3xl" />
      </div>
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Paint Enhancement &amp; Protection</h1>
          <p className="text-primary font-bold text-xl">From $40</p>
          <p className="text-gray-400 mt-2">Add these to any detail or book standalone.</p>
        </div>

        <p className="text-gray-300 text-lg leading-relaxed mb-10">
          Protect your paint and keep your car looking its best year-round. Our paint enhancement add-ons go beyond a basic wash — from a full wax seal to compound buffing that removes light scratches and oxidation. Whether your vehicle needs a quick wax refresh or a full paint correction, we&apos;ve got you covered right at your door.
        </p>

        <h2 className="text-2xl font-bold text-white mb-6">Available Services</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          {[
            { name: "Full Wax", price: "$40", desc: "Hand-applied wax for maximum paint protection and shine." },
            { name: "Compound Buff & Wax", price: "$90", desc: "Machine compound removes light scratches and oxidation, then sealed with wax." },
            { name: "Paint Correction", price: "Call for quote", desc: "Multi-stage correction to restore heavily faded or scratched paint." },
            { name: "Engine Detail", price: "$65–$110", desc: "Full engine bay cleaning and degreasing." },
            { name: "Floormat Replacement", price: "$35", desc: "New floor mat set installed for a fresh interior look." },
            { name: "Clay Bar Treatment", price: "$45", desc: "Removes embedded contaminants from paint before wax or polish." },
          ].map((addon) => (
            <div key={addon.name} className="flex flex-col justify-between p-5 rounded-lg bg-dark-lighter border border-white/5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white font-medium text-lg">{addon.name}</span>
                <span className="text-primary font-bold">{addon.price}</span>
              </div>
              <p className="text-gray-500 text-sm">{addon.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/get-quote" className="inline-flex items-center justify-center bg-primary text-black font-bold px-8 py-4 rounded-lg hover:bg-primary-dark transition text-lg">
            Get Your Free Quote
          </Link>
          <a href="tel:+12675951128" className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur text-white font-bold px-8 py-4 rounded-lg hover:bg-white/20 transition border border-white/20 text-lg">
            <Phone className="w-5 h-5" /> Call (267) 595-1128
          </a>
        </div>

        <div className="mt-20 pt-12 border-t border-white/10">
          <h3 className="text-xl font-bold text-white mb-6 text-center">Explore Our Other Services</h3>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
            <Link href="/services/full-detail-package" className="text-gray-400 hover:text-primary transition text-lg">Complete Detail Package →</Link>
            <Link href="/services/interior-detailing" className="text-gray-400 hover:text-primary transition text-lg">Interior Detailing →</Link>
            <Link href="/services/exterior-detailing" className="text-gray-400 hover:text-primary transition text-lg">Exterior Detailing →</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
