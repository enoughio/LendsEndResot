import type { Metadata } from "next";
import LifeWithoutMedicine from "@/components/events/life-without-medicine";

export const metadata: Metadata = {
  title: "Life Without Medicine · 23–26 January 2027 | Land's End",
  description:
    "A four-day stay-in retreat at Land's End, Sumiran Forest, near Bhopal, guided by Dr. Ranjana Garg and Dr. Monika Gupta. 23–26 January 2027.",
  openGraph: {
    title: "Life Without Medicine · 23–26 January 2027",
    description:
      "A four-day stay-in retreat at Land's End, Sumiran Forest, near Bhopal, guided by Dr. Ranjana Garg and Dr. Monika Gupta.",
    images: ["/events/life-without-medicine/2027/hero.jpg"],
  },
};

export default function LifeWithoutMedicineRetreatPage() {
  return <LifeWithoutMedicine />;
}
