import Image from "next/image";
import { leSiteClassName } from "@/components/landing/lands-end-fonts";
import LifeWithoutMedicineForm from "@/components/events/life-without-medicine-form";

const img = {
  hero: "/events/life-without-medicine/2027/hero.jpg",
  session: "/events/life-without-medicine/2027/session.jpg",
  ranjana: "/events/life-without-medicine/2027/ranjana.jpg",
  monika: "/events/life-without-medicine/2027/monika.jpg",
  yoga: "/events/life-without-medicine/2027/yoga.jpg",
  thali: "/events/life-without-medicine/2027/thali.jpg",
  exercises: "/events/life-without-medicine/2027/exercises.jpg",
  stretches: "/events/life-without-medicine/2027/stretches.jpg",
  lake: "/events/life-without-medicine/2027/lake.jpg",
  indoor: "/events/life-without-medicine/2027/indoor.jpg",
  closing: "/events/life-without-medicine/2027/closing.jpg",
};

const whatsappHref =
  "https://wa.me/918109669604?text=Hi%2C%20I%27d%20like%20to%20know%20more%20about%20Life%20Without%20Medicine%2C%2023-26%20January%202027.";

const elements = [
  { title: "Air and attitude", text: "How you breathe, and how your mindset shapes your health." },
  { title: "Nutrition", text: "What to eat, when to eat, and how to eat. Whole, fresh and local." },
  { title: "Sunlight", text: "Why sunlight matters beyond vitamin D, and how to use it safely." },
  { title: "Water", text: "How much, when, and how your body uses it." },
  { title: "Exercise", text: "Moving for a long, able life, not just for looks." },
  { title: "Rest", text: "Sleep habits, short naps, recovery and letting go of stress." },
];

const topics = [
  "The miracle of the human cell",
  "The impact of sugar and fat",
  "Alkalinity and acidity in your lifestyle",
  "Food, nutrition and how the body handles it",
  "Emotions, free radicals and antioxidants",
  "Micro-organisms and building immunity",
];

const days = [
  { when: "Day 1 · Sat 23 Jan", title: "Arrival and foundation", text: "Settling in, a health check-up, your body's intelligence, a first walk in the forest." },
  { when: "Day 2 · Sun 24 Jan", title: "What the body wants", text: "Organic food, nutrition, the five elements and a deeper time in nature." },
  { when: "Day 3 · Mon 25 Jan", title: "How the body responds", text: "Cells, organs and happiness, and how nature supports the body's own repair." },
  { when: "Day 4 · Tue 26 Jan", title: "Integration", text: "A closing circle and practical habits to take home." },
];

const rates = [
  ["AC dormitory, 6 sharing", "₹23,000"],
  ["AC dormitory, 4 sharing", "₹27,000"],
  ["AC room, 3 sharing", "₹29,000"],
  ["AC room, 2 sharing", "₹35,000"],
];

const gallery = [
  { src: img.yoga, alt: "Gentle morning yoga on the lawn", hiddenOnDesktop: false },
  { src: img.thali, alt: "A retreat thali of millet roti, rajma, vegetables and salad", hiddenOnDesktop: false },
  { src: img.exercises, alt: "Participants of all ages doing morning exercises at sunrise", hiddenOnDesktop: false },
  { src: img.stretches, alt: "Morning stretches at sunrise beside the cottages", hiddenOnDesktop: false },
  { src: img.lake, alt: "A session under a tree by the lake", hiddenOnDesktop: false },
  { src: img.indoor, alt: "An indoor session in the Life Without Medicine hall", hiddenOnDesktop: true },
];

function ActionLinks({ closing = false }: { closing?: boolean }) {
  return (
    <div className={closing ? "mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row" : "mt-6 flex flex-col gap-3 sm:flex-row"}>
      <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#D4A040] px-7 text-base font-semibold text-[#1F3D2E] hover:bg-[#e0b155]">
        {closing ? "WhatsApp +91 81096 69604" : "Ask on WhatsApp"}
      </a>
      <a href="#register" className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#F5EDDC] px-7 text-base font-semibold text-[#F5EDDC] hover:bg-[#F5EDDC]/10">
        Register now
      </a>
    </div>
  );
}

export default function LifeWithoutMedicine() {
  return (
    <main className={`${leSiteClassName} bg-[#F5EDDC] text-[#1F3D2E]`}>
      <section className="relative">
        <div className="relative h-[70vh] min-h-[460px] w-full">
          <Image src={img.hero} alt="A Life Without Medicine session by the lake at Sumiran Forest, at sunset" fill priority className="object-cover" sizes="100vw" />
        </div>
        <div className="absolute inset-0 bg-[#1F3D2E]/45" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-5xl px-5 pb-10 sm:px-8 sm:pb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4A040] sm:text-sm">Life Without Medicine · 23–26 January 2027</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight text-[#F5EDDC] sm:text-6xl">Four days in a forest, guided by two doctors.</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F5EDDC]/90 sm:text-lg">A stay-in retreat at Land&apos;s End, Sumiran Forest, on how air, food, sunlight, water, movement and rest shape everyday health.</p>
          <ActionLinks />
        </div>
      </section>

      <section className="border-b border-[#1F3D2E]/15 bg-[#1F3D2E] text-[#F5EDDC]">
        <dl className="mx-auto grid max-w-5xl grid-cols-2 gap-x-6 gap-y-5 px-5 py-8 sm:grid-cols-4 sm:px-8">
          <div><dt className="text-xs uppercase tracking-widest text-[#D4A040]">Dates</dt><dd className="mt-1 text-base font-semibold">23–26 Jan 2027<br /><span className="font-normal text-[#F5EDDC]/80">Republic Day weekend</span></dd></div>
          <div><dt className="text-xs uppercase tracking-widest text-[#D4A040]">Format</dt><dd className="mt-1 text-base font-semibold">3 nights, 4 days<br /><span className="font-normal text-[#F5EDDC]/80">Fully residential</span></dd></div>
          <div><dt className="text-xs uppercase tracking-widest text-[#D4A040]">Who</dt><dd className="mt-1 text-base font-semibold">Ages 15 to 90<br /><span className="font-normal text-[#F5EDDC]/80">An easy pace</span></dd></div>
          <div><dt className="text-xs uppercase tracking-widest text-[#D4A040]">Contribution</dt><dd className="mt-1 text-base font-semibold">From ₹23,000<br /><span className="font-normal text-[#F5EDDC]/80">Stay, meals, sessions</span></dd></div>
        </dl>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3A2317]">The idea</p>
        <h2 className="mt-3 text-3xl font-semibold leading-snug sm:text-4xl">We have, perhaps, only one disease: Nature Deficit Disorder.</h2>
        <div className="mt-6 space-y-4 text-lg leading-relaxed text-[#3A2317]">
          <p>Life Without Medicine began as a personal experiment. Physicians at Team Sumiran asked a simple question: what happens when the basics of healthy living are taken seriously, and practised every day?</p>
          <p>They tried it on themselves and their families first, on a stretch of once-barren land near Bhopal that they began restoring in 2006. Clean air, mineral-rich water, sunlight, farm-fresh food and real movement. In 2018 it became a structured four-day programme, and more than 1,000 people of every age have taken part since.</p>
          <p>It is not a new system of medicine. It is a way of living you can understand, follow and take home.</p>
        </div>
      </section>

      <section className="bg-[#1F3D2E]/5">
        <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3A2317]">Built on six elements</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Air, Nutrition, Sunlight, Water, Exercise, Rest.</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {elements.map((element) => (
              <div key={element.title} className="rounded-2xl bg-[#F5EDDC] p-6 ring-1 ring-[#1F3D2E]/10">
                <h3 className="text-xl font-semibold">{element.title}</h3>
                <p className="mt-2 text-[#3A2317]">{element.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
            <Image src={img.session} alt="Dr. Ranjana Garg teaching a session in the Life Without Medicine hall" fill className="object-cover" sizes="(min-width: 1024px) 480px, 100vw" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3A2317]">What you will explore</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Indoor sessions, outdoor immersions, quiet reflection.</h2>
            <ol className="mt-6 space-y-3 text-lg text-[#3A2317]">
              {topics.map((topic, index) => (
                <li key={topic} className="flex gap-3">
                  <span className="font-semibold text-[#D4A040]">{index + 1}</span>
                  {topic}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-[#1F3D2E] text-[#F5EDDC]">
        <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4A040]">Your guides</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Two doctors who live what they teach.</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="flex gap-5 rounded-2xl bg-[#F5EDDC]/5 p-6 ring-1 ring-[#F5EDDC]/15">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full ring-2 ring-[#D4A040]">
                <Image src={img.ranjana} alt="Dr. Ranjana Garg" fill className="object-cover object-top" sizes="96px" />
              </div>
              <div>
                <h3 className="text-xl font-semibold">Dr. Ranjana Garg</h3>
                <p className="text-sm text-[#D4A040]">MBBS, DCH</p>
                <p className="mt-2 text-[#F5EDDC]/85">Over 30 years in preventive medicine with a focus on holistic health, and a firm believer in the role of diet in everyday wellbeing.</p>
              </div>
            </div>
            <div className="flex gap-5 rounded-2xl bg-[#F5EDDC]/5 p-6 ring-1 ring-[#F5EDDC]/15">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full ring-2 ring-[#D4A040]">
                <Image src={img.monika} alt="Dr. Monika Gupta" fill className="object-cover object-top" sizes="96px" />
              </div>
              <div>
                <h3 className="text-xl font-semibold">Dr. Monika Gupta</h3>
                <p className="text-sm text-[#D4A040]">MBBS</p>
                <p className="mt-2 text-[#F5EDDC]/85">A physician who teaches budding doctors, trained in yoga and energy healing, and has guided many people towards wellness through lifestyle change.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3A2317]">A sample four days</p>
        <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">The shape of the retreat.</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {days.map((day) => (
            <div key={day.when} className="rounded-2xl border-t-4 border-[#D4A040] bg-white/60 p-6">
              <p className="text-sm font-semibold text-[#3A2317]">{day.when}</p>
              <h3 className="mt-1 text-xl font-semibold">{day.title}</h3>
              <p className="mt-2 text-[#3A2317]">{day.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-[#3A2317]/80">The detailed schedule is shared with participants on arrival.</p>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-14 sm:px-8 sm:pb-20">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {gallery.map((photo) => (
            <div key={photo.alt} className={`relative aspect-square w-full overflow-hidden rounded-xl${photo.hiddenOnDesktop ? " sm:hidden" : ""}`}>
              <Image src={photo.src} alt={photo.alt} fill className="object-cover" sizes="(min-width: 640px) 30vw, 50vw" />
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-[#3A2317]/80">Photos from the last Life Without Medicine retreat at Land&apos;s End.</p>
      </section>

      <section className="bg-[#1F3D2E]/5">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3A2317]">Contribution</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Per person, all-inclusive.</h2>
          <div className="mt-8 overflow-hidden rounded-2xl bg-[#F5EDDC] ring-1 ring-[#1F3D2E]/15">
            {rates.map(([label, price], index) => (
              <div key={label} className={`flex items-center justify-between gap-4 px-5 py-4${index < rates.length - 1 ? " border-b border-[#1F3D2E]/10" : ""}`}>
                <span>{label}</span>
                <span className="font-semibold">{price}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[#3A2317]">Includes shared accommodation, all meals, every session and activity. Register below; the payment link is shared after registration.</p>
        </div>
      </section>

      <section id="register" className="scroll-mt-24 bg-[#1F3D2E]">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4A040]">Register</p>
          <h2 className="mt-3 text-3xl font-semibold text-[#F5EDDC] sm:text-4xl">Book your seat.</h2>
          <p className="mt-3 text-lg text-[#F5EDDC]/85">Fill this in and tap Register. WhatsApp opens with your details ready to send to us. We reply with the payment link and everything you need for your stay.</p>
          <LifeWithoutMedicineForm />
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3A2317]">Is it for you</p>
        <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Planned for every age, at an easy pace.</h2>
        <div className="mt-6 space-y-4 text-lg leading-relaxed text-[#3A2317]">
          <p>Past participants have been between 15 and 90 years old. Some come for prevention, some to change long-held habits, some to understand their own health better.</p>
          <p>This is a forest property with uneven paths. If walking is difficult for you, tell us when you register and we will plan around your needs.</p>
          <p className="rounded-xl bg-[#1F3D2E]/5 p-4 text-base">The programme teaches lifestyle. It does not replace medical care. If you take medicines, continue them as advised by your own doctor.</p>
        </div>
      </section>

      <section className="bg-[#1F3D2E]/5">
        <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3A2317]">Getting here</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Inside Sumiran Forest, about an hour from Bhopal.</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-[#F5EDDC] p-6 ring-1 ring-[#1F3D2E]/10">
              <h3 className="text-xl font-semibold">By air</h3>
              <p className="mt-2 text-[#3A2317]">Fly into Bhopal, then a cab to the forest. Indore airport is about 170 km away.</p>
            </div>
            <div className="rounded-2xl bg-[#F5EDDC] p-6 ring-1 ring-[#1F3D2E]/10">
              <h3 className="text-xl font-semibold">By train</h3>
              <p className="mt-2 text-[#3A2317]">Bhopal Junction, Rani Kamlapati, or Sehore (25 km), then a cab.</p>
            </div>
            <div className="rounded-2xl bg-[#F5EDDC] p-6 ring-1 ring-[#1F3D2E]/10">
              <h3 className="text-xl font-semibold">By road</h3>
              <p className="mt-2 text-[#3A2317]">Tar road up to Sagoni village, then a short dirt road. Follow the Land&apos;s End boards.</p>
            </div>
          </div>
          <p className="mt-4 text-[#3A2317]">There is no public transport to the gate. Message us and we will help arrange pickups or shared taxis.</p>
        </div>
      </section>

      <section className="relative">
        <div className="relative h-[60vh] min-h-[420px] w-full">
          <Image src={img.closing} alt="Morning exercises on the lawn at Land's End" fill className="object-cover" sizes="100vw" />
        </div>
        <div className="absolute inset-0 bg-[#1F3D2E]/70" />
        <div className="absolute inset-0 mx-auto flex max-w-3xl flex-col items-center justify-center px-5 text-center">
          <h2 className="text-3xl font-semibold text-[#F5EDDC] sm:text-5xl">Four days. One forest.</h2>
          <p className="mt-3 text-lg text-[#F5EDDC]/90">23–26 January 2027, over the Republic Day weekend. Seats are limited by the rooms we have.</p>
          <ActionLinks closing />
        </div>
      </section>

      <p className="mx-auto max-w-5xl px-5 py-6 text-center text-sm text-[#3A2317]/80 sm:px-8">Life Without Medicine is organised by Sumiran Ecological Foundation and hosted at Land&apos;s End, The Last Resort.</p>
    </main>
  );
}
