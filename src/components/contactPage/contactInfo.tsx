'use client'

import React from "react";
import ContactForm from "./ContactForm";
import Image from "next/image";
import Link from "next/link";

const ContactInfo = () => {
  return (
    <div className="w-full px-5 py-10 sm:px-8 lg:py-14">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_2fr] lg:gap-8">
          <div className="space-y-5">
            <div className="rounded-lg border border-forest/20 bg-paper p-6">
              <div className="mb-5 flex items-center gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-forest">
                  <div className="relative size-6">
                    <Image
                      src="/icons/call.png"
                      alt="Phone"
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
                <h2 className="font-display text-3xl font-medium leading-none text-forest">
                  Call To Us
                </h2>
              </div>
              <div className="space-y-3 text-forest/85">
                <p className="text-base">
                  We are available to assist you with your journey to nature 24/7.
                </p>
                <p className="text-base font-medium text-forest">Phone: +91 8109669604</p>
              </div>
            </div>

            <div className="rounded-lg border border-forest/20 bg-paper p-6">
              <div className="mb-5 flex items-center gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-forest">
                  <div className="relative size-6">
                    <Image
                      src="/icons/email.png"
                      alt="Email"
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
                <h2 className="font-display text-3xl font-medium leading-none text-forest">
                  Write To US
                </h2>
              </div>
              <div className="space-y-3 text-forest/85">
                <p className="text-base">
                  Fill out our form and we will contact you within 24 hours.
                </p>
                <p className="text-base">Email: landsend.sumiran@gmail.com</p>
                <p className="text-base">Website: sumiran.org</p>
                <div className="flex flex-wrap gap-3 pt-1 text-sm text-forest">
                  <Link href="/terms-and-conditions" className="hover:text-gold">Terms &amp; Conditions</Link>
                  <Link href="/privacy-policy" className="hover:text-gold">Privacy Policy</Link>
                </div>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-forest/20 bg-paper p-6">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;
