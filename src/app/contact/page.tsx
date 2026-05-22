import type { Metadata } from "next";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | Rolling Reflections Mobile Detailing",
  description: "Contact Rolling Reflections Mobile Detailing. Call (267) 595-1128 or (973) 388-1458. Serving Philadelphia, PA and South Jersey.",
};

export default function ContactPage() {
  return (
    <section className="py-16 lg:py-24 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Get in <span className="text-primary">Touch</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            Ready to get your vehicle detailed? Give us a call or fill out the quote form — we&apos;ll come to you anywhere in Philadelphia or South Jersey.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 rounded-lg bg-dark-lighter border border-white/5">
              <div className="text-primary mt-0.5"><Phone className="w-6 h-6" /></div>
              <div>
                <p className="text-gray-400 text-xs font-medium mb-1">Phone</p>
                <a href="tel:+12675951128" className="text-white hover:text-primary transition font-semibold block">(267) 595-1128</a>
                <a href="tel:+19733881458" className="text-white hover:text-primary transition font-semibold block">(973) 388-1458</a>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-lg bg-dark-lighter border border-white/5">
              <div className="text-primary mt-0.5"><Mail className="w-6 h-6" /></div>
              <div>
                <p className="text-gray-400 text-xs font-medium mb-1">Email</p>
                <a href="mailto:rollingreflectionsdetailing@gmail.com" className="text-white hover:text-primary transition">rollingreflectionsdetailing@gmail.com</a>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-lg bg-dark-lighter border border-white/5">
              <div className="text-primary mt-0.5"><MapPin className="w-6 h-6" /></div>
              <div>
                <p className="text-gray-400 text-xs font-medium mb-1">Service Area</p>
                <span className="text-white">Philadelphia, PA · South Jersey &amp; Surrounding Areas</span>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-lg bg-dark-lighter border border-white/5">
              <div className="text-primary mt-0.5"><Clock className="w-6 h-6" /></div>
              <div>
                <p className="text-gray-400 text-xs font-medium mb-1">Hours</p>
                <span className="text-white">Monday – Sunday: By Appointment</span>
              </div>
            </div>

            <Link href="/get-quote" className="inline-flex items-center justify-center bg-primary text-black font-bold px-8 py-4 rounded-lg hover:bg-primary-dark transition text-lg w-full sm:w-auto">
              Get a Free Quote
            </Link>
          </div>

          <div className="rounded-xl overflow-hidden border border-white/10 h-[400px] lg:h-auto">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d393404.2!2d-75.4!3d39.95!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c6b7d8d4b54beb%3A0x89f514d88784f4b!2sPhiladelphia%2C%20PA!5e0!3m2!1sen!2sus!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "400px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Rolling Reflections Mobile Detailing — Philadelphia & South Jersey"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
