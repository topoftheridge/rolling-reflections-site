import Hero from "@/components/Hero";
import QuoteForm from "@/components/QuoteForm";
import HeroBackground from "@/components/HeroBackground";
import Link from "next/link";
import { locations } from "@/data/locations";
import { Sparkles, Shield, Clock, Droplets } from "lucide-react";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Rolling Reflections Mobile Detailing",
    description: "Professional mobile detailing in Philadelphia, PA and South Jersey. Interior & exterior detailing — we come to you.",
    telephone: "+12675951128",
    email: "rollingreflectionsdetailing@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Philadelphia",
      addressRegion: "PA",
      addressCountry: "US",
    },
    areaServed: [
      { "@type": "City", name: "Philadelphia, PA" },
      { "@type": "AdministrativeArea", name: "South Jersey" },
    ],
    priceRange: "$$",
    openingHours: "Mo-Su 08:00-18:00",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <HeroBackground>
        <Hero
          title="Rolling Reflections Mobile Detailing"
          subtitle="Professional mobile detailing serving Philadelphia, PA and South Jersey. We come to you — at home, at work, wherever your car is parked."
        />
        <div className="relative z-10 px-4 sm:px-6 lg:px-8 pb-12 -mt-16">
          <QuoteForm />
        </div>
      </HeroBackground>

      {/* Why Choose Us */}
      <section className="py-20 lg:py-32 bg-dark-light">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3">Why Rolling Reflections</p>
          <h2 className="text-3xl lg:text-5xl font-bold text-white leading-tight max-w-2xl mb-16">
            Not your average<br />car wash.
          </h2>

          <div className="space-y-16">
            <div className="flex items-start gap-6 lg:gap-10">
              <div className="text-primary shrink-0 mt-1"><Sparkles className="w-6 h-6" /></div>
              <div>
                <h3 className="font-bold text-white text-xl mb-2">We Come To You</h3>
                <p className="text-gray-400 text-base leading-relaxed max-w-xl">
                  No drop-offs, no waiting rooms. Our fully equipped mobile unit comes directly to your home, office, or anywhere your vehicle is. Book a time, we handle the rest.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6 lg:gap-10">
              <div className="text-primary shrink-0 mt-1"><Shield className="w-6 h-6" /></div>
              <div>
                <h3 className="font-bold text-white text-xl mb-2">Professional Results Every Time</h3>
                <p className="text-gray-400 text-base leading-relaxed max-w-xl">
                  We use professional-grade products and proven techniques to deliver showroom-quality results. Every vehicle gets meticulous attention — interior and exterior.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6 lg:gap-10">
              <div className="text-primary shrink-0 mt-1"><Clock className="w-6 h-6" /></div>
              <div>
                <h3 className="font-bold text-white text-xl mb-2">Serving Philly &amp; South Jersey</h3>
                <p className="text-gray-400 text-base leading-relaxed max-w-xl">
                  We cover both sides of the Delaware River — Philadelphia and surrounding areas in PA, plus South Jersey communities. One call gets us to your door.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6 lg:gap-10">
              <div className="text-primary shrink-0 mt-1"><Droplets className="w-6 h-6" /></div>
              <div>
                <h3 className="font-bold text-white text-xl mb-2">Inside &amp; Out — Top to Bottom</h3>
                <p className="text-gray-400 text-base leading-relaxed max-w-xl">
                  From deep interior steam cleaning and odor removal to exterior hand wash, clay bar, wax, and paint protection — we handle the full detail so your car looks and feels brand new.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 lg:py-24 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-white text-center mb-4">
            Our <span className="text-primary">Services</span>
          </h2>
          <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
            From deep interior cleaning to full exterior restoration — professional mobile detailing packages brought directly to you in Philadelphia and South Jersey.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Interior */}
            <Link href="/services/interior-detailing" className="group relative rounded-xl overflow-hidden border border-white/5 hover:border-primary/50 transition min-h-[320px] flex flex-col justify-center">
              <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/rollingreflectionsinteriorcard.png')" }} />
              <div className="absolute inset-0 bg-black/60" />
              <div className="relative p-8 flex flex-col items-start gap-3">
                <h3 className="text-3xl lg:text-4xl font-bold text-white leading-tight">Interior Detailing</h3>
                <p className="text-primary font-bold text-lg">Starting at $100</p>
                <p className="text-gray-200 text-base leading-relaxed">Steam cleaning, stain removal, carpet shampooing, odor elimination, leather conditioning, and full interior restoration.</p>
                <span className="text-primary text-base font-medium group-hover:underline mt-1">Learn More →</span>
              </div>
            </Link>

            {/* Exterior */}
            <Link href="/services/exterior-detailing" className="group relative rounded-xl overflow-hidden border border-white/5 hover:border-primary/50 transition min-h-[320px] flex flex-col justify-center">
              <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/exteriorcard1.jpg')" }} />
              <div className="absolute inset-0 bg-black/60" />
              <div className="relative p-8 flex flex-col items-start gap-3">
                <h3 className="text-3xl lg:text-4xl font-bold text-white leading-tight">Exterior Detailing</h3>
                <p className="text-primary font-bold text-lg">Starting at $100</p>
                <p className="text-gray-200 text-base leading-relaxed">Hand wash, clay bar treatment, wax, tire &amp; wheel cleaning, bug &amp; tar removal, trim restoration.</p>
                <span className="text-primary text-base font-medium group-hover:underline mt-1">Learn More →</span>
              </div>
            </Link>

            {/* Paint */}
            <Link href="/services/paint-protection" className="group relative rounded-xl overflow-hidden border border-white/5 hover:border-primary/50 transition min-h-[320px] flex flex-col justify-center">
              <div className="absolute inset-0 bg-cover bg-top scale-125 origin-top" style={{ backgroundImage: "url('/Paintcard1.jpg')" }} />
              <div className="absolute inset-0 bg-black/60" />
              <div className="relative p-8 flex flex-col items-start gap-3">
                <h3 className="text-2xl lg:text-3xl font-bold text-white leading-tight">Paint Enhancement &amp;&nbsp;Protection</h3>
                <p className="text-primary font-bold text-lg">From $40</p>
                <p className="text-gray-200 text-base leading-relaxed">Full wax, compound buff &amp; wax, paint correction, engine detail — add-ons to protect your investment.</p>
                <span className="text-primary text-base font-medium group-hover:underline mt-1">Learn More →</span>
              </div>
            </Link>
          </div>

          {/* Full Package CTA */}
          <Link href="/services/full-detail-package" className="group mt-8 block rounded-xl border border-white/10 hover:border-primary/50 transition bg-gradient-to-r from-dark-lighter to-dark-light p-8 lg:p-10">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div>
                <h3 className="text-2xl lg:text-3xl font-bold text-white mb-2">Complete Detail Package</h3>
                <p className="text-gray-300 text-base lg:text-lg leading-relaxed mb-3">Interior + Exterior detailing bundled together — the full Rolling Reflections treatment, inside and out.</p>
                <p className="text-primary font-bold text-xl">Starting at $200</p>
                <p className="text-gray-400 text-sm mt-1">Final pricing depends on vehicle size and condition.</p>
              </div>
              <div className="shrink-0">
                <span className="inline-block bg-primary text-black font-semibold px-8 py-3 rounded-lg group-hover:bg-primary-dark transition text-lg">Get Exact Quote</span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Areas Served */}
      <section className="py-16 lg:py-24 bg-dark-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-white text-center mb-4">
            Areas We <span className="text-primary">Serve</span>
          </h2>
          <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
            Proudly serving Philadelphia, South Jersey, and surrounding communities on both sides of the Delaware River.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {locations.map((loc) => (
              <Link
                key={loc.slug}
                href={`/${loc.slug}`}
                className="p-4 rounded-lg bg-dark-lighter border border-white/5 hover:border-primary/50 transition text-center group"
              >
                <span className="text-white font-semibold group-hover:text-primary transition">{loc.name} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Two phone CTA */}
      <section className="py-16 lg:py-24 bg-dark">
        <div className="max-w-2xl mx-auto text-center px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready for the <span className="text-primary">Rolling Reflections</span> Treatment?
          </h2>
          <p className="text-gray-400 mb-6">
            Call us today or fill out the form for a free, no-obligation quote. We serve Philadelphia and all of South Jersey.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="tel:+12675951128" className="inline-flex items-center justify-center bg-primary text-black font-bold px-8 py-4 rounded-lg hover:bg-primary-dark transition text-lg">
              Call (267) 595-1128
            </a>
            <a href="tel:+19733881458" className="inline-flex items-center justify-center bg-white/10 text-white font-bold px-8 py-4 rounded-lg hover:bg-white/20 transition border border-white/20 text-lg">
              Call (973) 388-1458
            </a>
          </div>
          <div className="mt-6">
            <Link href="/get-quote" className="text-primary hover:text-primary-light transition font-semibold underline underline-offset-4">
              Or fill out our online quote form →
            </Link>
          </div>
          <div className="mt-8 text-sm text-gray-500">
            Philadelphia, PA &amp; South Jersey &nbsp;|&nbsp; Mobile Service — We Come to You
          </div>
        </div>
      </section>
    </>
  );
}
