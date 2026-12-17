import React from "react";
import Link from "next/link";
import { Metadata } from 'next';
import ContactHero from "@/components/contactPage/ContactHero";
import ContactInfo from "@/components/contactPage/contactInfo";
import { leSiteClassName } from "@/components/landing/lands-end-fonts";

export const metadata: Metadata = {
  title: "Land's End | Contact Us",
  description: "Get in touch with Land's End Resort at Sumiran Forest. Phone:  | Email: landsend.sumiran@gmail.com | Located near Bhopal, Madhya Pradesh 462038.",
  openGraph: {
    title: "Contact Land's End Resort | Sumiran Forest",
    description: "Reach out to us for bookings, inquiries, or more information about our eco resort near Bhopal.",
  },
};

const Contact = () => {

  return (
    <div className={leSiteClassName}>
      <ContactHero />
      <ContactInfo/>
      <section className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8">
        <div className="rounded-lg border border-forest/20 bg-paper p-6 md:p-8">
          <h2 className="m-0 font-display text-3xl font-medium leading-tight text-forest md:text-4xl">Contact FAQ</h2>
          <div className="mt-3 h-1 w-12 bg-gold" />
          <p className="mt-4 max-w-3xl text-sm text-forest/80 md:text-base">
            Common questions about reaching Land&apos;s End Resort, booking support, and planning your visit in
            Sumiran Forest near Bhopal.
          </p>

          <div className="mt-6 space-y-4">
            <div className="rounded-lg border border-forest/15 bg-cream p-4 md:p-5">
              <h3 className="font-display text-xl font-semibold text-forest">What is the fastest way to contact the resort?</h3>
              <p className="mt-2 text-sm text-forest/80 md:text-base">
                Call or email our team for booking support, event inquiries, and availability. We respond quickly
                during business hours.
              </p>
            </div>

            <div className="rounded-lg border border-forest/15 bg-cream p-4 md:p-5">
              <h3 className="font-display text-xl font-semibold text-forest">Can I book a day visit or a group outing?</h3>
              <p className="mt-2 text-sm text-forest/80 md:text-base">
                Yes, we offer day visit packages and group bookings. Share your dates and group size, and we will
                suggest the right package.
              </p>
            </div>

            <div className="rounded-lg border border-forest/15 bg-cream p-4 md:p-5">
              <h3 className="font-display text-xl font-semibold text-forest">Where is Land&apos;s End Resort located?</h3>
              <p className="mt-2 text-sm text-forest/80 md:text-base">
                We are located in Sumiran Forest near Bhopal, Madhya Pradesh. The contact section includes the
                exact address and directions.
              </p>
            </div>

            <div className="rounded-lg border border-forest/15 bg-cream p-4 md:p-5">
              <h3 className="font-display text-xl font-semibold text-forest">How early should I contact you for events?</h3>
              <p className="mt-2 text-sm text-forest/80 md:text-base">
                For retreats, celebrations, or corporate events, reach out at least 2 to 4 weeks in advance so we
                can reserve spaces and customize your itinerary.
              </p>
            </div>
          </div>
        </div>
      </section>
      <footer className="bg-forest text-cream">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-[13px] sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>© {new Date().getFullYear()} Land&apos;s End, The Last Resort</span>
          <span>
            <Link href="/terms-and-conditions" className="text-cream">Terms</Link>
            {" · "}
            <Link href="/privacy-policy" className="text-cream">Privacy</Link>
            {" · "}
            <Link href="/about/work-with-us" className="text-cream">Work with us</Link>
          </span>
        </div>
      </footer>
    </div>
  );
};

export default Contact;
