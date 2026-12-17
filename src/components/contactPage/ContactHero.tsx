import Image from "next/image";
import React from "react";

const ContactHero = () => {
  return (
    <div className="relative h-[32vh] min-h-56 overflow-hidden lg:h-[28vh]">
      <Image
        src="/gallery/con2.jpeg"
        alt="Forest at Land's End"
        className="object-cover object-[70%_center] sm:object-center"
        fill
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-r from-forest/92 via-forest/70 to-forest/35" />
      <div className="absolute inset-x-0 bottom-0 z-10 px-5 pb-8 text-cream sm:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold">Sumiran Forest</p>
          <h1 className="m-0 font-display text-5xl font-medium leading-[1.02] md:text-6xl">Contact</h1>
          <p className="mt-3 max-w-xl text-sm text-cream/90 md:text-base">
            Questions, bookings, or custom requests, we usually respond within 24 hours.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContactHero;
