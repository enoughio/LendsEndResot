import { Metadata } from "next";
// import { OverviewPage } from "@/components/booking/overview-page";
import ExperienceBooking from "@/components/booking/experience-booking";

export const metadata: Metadata = {
  title: "Book an experience | Land's End, The Last Resort",
  description:
    "Book an experience at Land's End, The Last Resort in Sumiran Forest: half day, full day or an overnight stay.",
  openGraph: {
    title: "Book an experience | Land's End, The Last Resort",
    description:
      "Book an experience at Land's End, The Last Resort in Sumiran Forest: half day, full day or an overnight stay.",
    images: ["/gallery/room1.jpeg"],
  },
};

/*
Previous booking metadata, kept so it can be restored:

export const metadata: Metadata = {
  title: "Land's End | Book Your Stay",
  description: "Book your stay at Land's End Resort, Sumiran Forest. Choose from overnight stays or day visits. Experience nature, activities, organic dining, and sustainable living near Bhopal.",
  openGraph: {
    title: "Book Your Stay | Land's End Resort",
    description: "Reserve your eco-friendly accommodation at Sumiran Forest. Overnight stays and day visits available.",
    images: ['/gallery/room1.jpeg'],
  },
};
*/

const Page = () => {
  return <ExperienceBooking />;

  /*
  Previous booking page. Restore by deleting the return above and uncommenting this block.
  return (
    <OverviewPage />
  )
  */
};

export default Page;

// import React from 'react'

// const page = () => {
//   return (
//     <div>page</div>
//   )
// }

// export default page
