import { Metadata } from "next";
import LandsEndLanding from "@/components/landing/lands-end-landing";
// import Fotter from "@/components/Fotter";
// import AboutSerenity from "@/components/home/AboutSerenity";
// import Activites from "@/components/home/Activites";
// import Dining from "@/components/home/Dining";
// import Gallery from "@/components/home/Gallery";
// import Hero from "@/components/home/Hero";
// import IdealFor from "@/components/home/IdealFor";
// import Location from "@/components/home/Location";
// import Testimonials from "@/components/home/Testimonials";

import "reflect-metadata";

export const metadata: Metadata = {
  title: "Land's End, The Last Resort | A forest retreat near Bhopal",
  description:
    "A forest retreat inside Sumiran Forest, about an hour from Bhopal. Day visits, overnight stays, adventure, stargazing and EDUNIC school programmes.",
  openGraph: {
    title: "Land's End, The Last Resort | A forest retreat near Bhopal",
    description:
      "A forest retreat inside Sumiran Forest, about an hour from Bhopal. Day visits, overnight stays, adventure, stargazing and EDUNIC school programmes.",
    images: ["/gallery/room1.jpeg"],
  },
};

/*
Previous home metadata, kept so it can be restored:

export const metadata: Metadata = {
  title: "Land's End | Home",
  description: "Discover Land's End Resort at Sumiran Forest - A 600-acre eco resort near Bhopal with pristine nature, clean air (AQI <10), and sustainable living. Experience forest walks, bird watching, organic dining, and more.",
  openGraph: {
    title: "Land's End Resort | Sumiran Forest - Eco Resort Near Bhopal",
    description: "Discover 300 acres of pristine forest with activities like bird watching, forest walks, stargazing, and organic dining.",
    images: ['/gallery/room1.jpeg'],
  },
};
*/

export default function Home() {
  return <LandsEndLanding />;

  /*
  Previous home page. Restore by deleting the return above and uncommenting this block.
  The Testimonials line below was originally a JSX comment. A space is inserted before the
  closing marker so this block comment stays valid. Put the marker back when restoring.
  return (
    <div className="h-screen">
      <Hero />
      <AboutSerenity />
      <Activites />
      <IdealFor />
      <Dining />
      <Gallery />
      <Location />
      {/* <Testimonials /> * /}
      <Fotter />
    </div>
  );
  */
}
