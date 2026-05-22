import type { Metadata } from "next";
import Image from "next/image";
import Hero from "@/components/Hero";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | Rolling Reflections Mobile Detailing",
  description: "Rolling Reflections Mobile Detailing provides professional mobile auto detailing across Philadelphia, PA and South Jersey. Learn about our team and services.",
};

export default function AboutPage() {
  return (
    <>
      <div className="relative overflow-hidden">
        <Image src="/rollingreflectionsabouthero.png" alt="" fill className="object-cover object-center" priority />
        <div className="absolute inset-0 bg-black/65" />
        <div className="relative">
          <Hero
            title="Rolling Reflections Mobile Detailing"
            subtitle="Professional Mobile Detailing — Philadelphia & South Jersey"
            showCTA={false}
          />
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row gap-4 justify-center pb-12 -mt-20">
            <Link href="/get-quote" className="inline-flex items-center justify-center bg-primary text-black font-bold px-8 py-4 rounded-lg hover:bg-primary-dark transition text-lg">
              GET A FREE QUOTE
            </Link>
            <a href="tel:+12675951128" className="inline-flex items-center justify-center bg-white/10 backdrop-blur text-white font-bold px-8 py-4 rounded-lg hover:bg-white/20 transition border border-white/20 text-lg">
              Call (267) 595-1128
            </a>
          </div>
        </div>
      </div>

      {/* About Content */}
      <section className="py-16 lg:py-24 bg-dark">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                Mobile Detailing in Philadelphia &amp; South Jersey | <span className="text-primary">Rolling Reflections</span>
              </h2>
              <p className="text-primary font-medium mb-8 text-lg">
                Rolling Reflections Mobile Detailing brings professional, showroom-quality auto detailing directly to your doorstep — serving Philadelphia, PA and all of South Jersey.
              </p>
              <div className="prose prose-invert max-w-none text-gray-300 leading-relaxed space-y-4">
                <p>
                  We believe getting your car detailed should be as easy as making a phone call. That&apos;s why we built Rolling Reflections as a fully mobile operation — no shop, no drop-off, no waiting. Our team comes to you fully equipped with everything needed to transform your vehicle inside and out.
                </p>
                <p>
                  From the streets of Philadelphia to the suburbs of South Jersey, we&apos;ve been serving drivers across the Delaware Valley with interior and exterior detailing services. Whether your car needs a deep interior steam clean after a long winter, or an exterior correction and wax to bring the paint back to life — we do it all on-location.
                </p>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border border-white/10 bg-dark-lighter aspect-[4/3] flex items-center justify-center">
              {/* Replace with real about image once uploaded */}
              <span className="text-gray-600 text-sm">[Image — about-1.jpg]</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mt-16">
            <div className="rounded-xl overflow-hidden border border-white/10 bg-dark-lighter aspect-[4/3] flex items-center justify-center order-2 lg:order-1">
              <span className="text-gray-600 text-sm">[Image — about-2.jpg]</span>
            </div>
            <div className="order-1 lg:order-2">
              <div className="prose prose-invert max-w-none text-gray-300 leading-relaxed space-y-4">
                <p>
                  Our interior detailing service includes steam cleaning, carpet shampooing, stain and odor removal, leather conditioning, and full dashboard and console detailing. We remove everything from pet hair and food stains to smoke odors — leaving your interior sanitized, fresh, and like new.
                </p>
                <p>
                  On the exterior, we perform hand washes, clay bar paint decontamination, machine and hand wax, bug and tar removal, tire dressing, and chrome polishing. We treat every vehicle with care and precision — from daily drivers to show cars.
                </p>
                <p>
                  Two numbers, one team. Call (267) 595-1128 or (973) 388-1458 and we&apos;ll get you scheduled.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 lg:py-24 bg-dark-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-white text-center mb-4">
            Our <span className="text-primary">Work</span>
          </h2>
          <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
            A look at some of the vehicles we&apos;ve transformed across Philadelphia and South Jersey.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="rounded-lg overflow-hidden border border-white/10 bg-dark-lighter aspect-square flex items-center justify-center">
                <span className="text-gray-600 text-xs">[gallery-{i}.jpg]</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-20 bg-dark">
        <div className="max-w-2xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to See the <span className="text-primary">Difference</span>?
          </h2>
          <p className="text-gray-400 mb-6">Get in touch for a free quote. We serve Philadelphia, South Jersey, and surrounding areas.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="tel:+12675951128" className="inline-flex items-center justify-center bg-primary text-black font-bold px-8 py-4 rounded-lg hover:bg-primary-dark transition text-lg">
              Call (267) 595-1128
            </a>
            <Link href="/get-quote" className="inline-flex items-center justify-center bg-white/10 text-white font-bold px-8 py-4 rounded-lg hover:bg-white/20 transition border border-white/20 text-lg">
              GET A FREE QUOTE
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
