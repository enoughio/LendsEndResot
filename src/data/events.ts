export type Event = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  images: string[];
  startDate: string;
  endDate?: string;
  time: string;
  location: string;
  price?: string;
  earlyPrice?: string;
  regularPrice?: string;
  earlyBirdDeadline?: string;
  seats?: number;
  registrationLink?: string;
  contact?: string[];
  includes?: string[];
  excludes?: string[];
  whoFor?: string[];
  sections?: { title: string; paragraphs?: string[]; bullets?: string[] }[];
  customPagePath?: string;
  pdfUrl?: string;
};

export const events: Event[] = [

  {
    id: "10",
    slug: "antarvan-2026",
    customPagePath: "/antarvan",
    title: "Antarvan — An Ashtanga Yoga Retreat",
    shortDescription:
      "A three-day Ashtanga Yoga retreat through Patanjali's eight limbs. Eight limbs. One forest. Return to yourself.",
    description:
      "Antarvan — अंतर्वन, the forest within — follows Ashtanga in its original sense: Patanjali's eight limbs of yoga. Over three days in Sumiran Forest, you move from how you live, to the body, the breath and the senses, and finally to stillness. Each limb is introduced, then experienced in nature, guided by Alifia, therapeutic yoga instructor and founder of Aadhara Yoga.",
    images: ["/events/antarvan/home.jpeg"],
    startDate: "2026-12-11",
    endDate: "2026-12-13",
    time: "Three days, two nights",
    location: "Land's End — The Last Resort, Sumiran Forest, Near Bhopal",
    price: "From ₹11,200 per person",
    contact: ["+91 89891 10232", "+91 81096 69604"],
    includes: [
      "Return travel from Bhopal",
      "Two nights' stay",
      "All meals, high tea and morning juice",
      "All yoga, pranayama and meditation sessions",
      "Guided forest walks, archery and target shooting",
      "Bonfire evenings, storytelling and stargazing",
    ],
  },

  {
    id: "1",
    slug: "van-deepotsav-2026",
    customPagePath: "/van-deepotsav",
    title: "Van Deepotsav — A Forest Diwali",
    shortDescription:
      "Celebrate a cracker-free, noise-free Diwali with diyas, Laxmi Pujan, forest walks, bonfire, stargazing and adventure.",
    description:
      "Spend 8–9 November 2026 inside Sumiran Forest for a slower, more connected Diwali surrounded by nature.",
    images: ["/events/van-deepotsav/ForestandDia.png"],
    startDate: "2026-11-08",
    endDate: "2026-11-09",
    time: "One night in the forest",
    location: "Land's End — The Last Resort, Sumiran Forest, Near Bhopal",
    price: "Starts at INR 2,100 per person",
    registrationLink: "https://rzp.io/rzp/0YLr5Dx",
    contact: [ "+91 88713 17382", "+91 81096 69604", "landsend.sumiran@gmail.com" ],
  },

  {
    id: "9",
    slug: "edunic-learning-in-the-wild",
    customPagePath: "/edunic#contact",
    title: "EDUNIC — Learning in the Wild",
    shortDescription:
      "A nature, adventure and storytelling program for school students from Classes 4 to 10, set inside Sumiran Forest near Bhopal.",
    description:
      "EDUNIC brings structured, hands-on learning into a living forest. Students explore nature, take part in adventure and creative activities, and build observation, storytelling and teamwork skills with experienced facilitators.",
    images: ["/about/aboutHero.png"],
    startDate: "year-round",
    time: "Flexible school programs",
    location: "Land's End — The Last Resort, Sumiran Forest, Near Bhopal",
    contact: ["+91 88713 17382", "+91 81096 69604", "landsend.sumiran@gmail.com"],
    includes: [
      "Nature trails and forest learning",
      "Adventure sports and team challenges",
      "Hands-on farming and craft activities",
      "Storytelling, nature journaling and reflection",
      "NEP 2020-aligned school documentation",
    ],
  },

  {
    id: "8",
    slug: "the-forest-table-2026",
    title: "The Forest Table",
    shortDescription:
      "An afternoon for Bhopal's business owners: farm lunch, meaningful conversations, a forest walk and tea at Land's End.",
    description:
      `Imagine your next business meeting with birdsong in the background.

The Forest Table brings business owners from Bhopal together for an afternoon inside Sumiran Forest. Share lunch from the farm, exchange ideas and experiences around the round table, walk into the forest, and gather for tea as the light softens.

Seats are limited. Register and complete the payment to confirm your place. Overnight stay can be requested separately and is strictly subject to availability.`,
    images: [ "/events/forest-table.jpeg", "/gallery/forestView.jpeg", "/gallery/forestwalk.jpeg", "/gallery/food_sumiran.jpeg"],
    startDate: "2026-10-10",
    time: "Afternoon gathering",
    location: "Land's End — The Last Resort, Sumiran Forest",
    price: "INR 999 per participant",
    registrationLink: "https://forms.gle/3NHqw9qBtXNRWQXb7",
    contact: ["+91 88713 17382", "landsend.sumiran@gmail.com"],
    includes: [ 
      "Lunch from the farm",
      "Round-table business conversations",
      "Guided walk into the forest",
      "Tea as the light softens",
    ],
    sections: [
      {
        title: "What to Expect",
        paragraphs: [
          "A slower, more thoughtful setting for business owners to meet, share what they are building, and find useful connections away from the usual meeting room.",
        ],
        bullets: [
          "Conversations with business owners from Bhopal",
          "A shared meal made with produce from the farm",
          "Time outdoors in the Sumiran Forest",
          "Tea and unhurried conversation as evening approaches",
        ],
      },
      {
        title: "Registration",
        bullets: [
          "Contribution: INR 999 per participant",
          "Limited seats available",
          "Registration and completed payment are required to confirm your place",
          "Overnight stay on request, strictly subject to availability",
          "Questions: +91 88713 17382 or landsend.sumiran@gmail.com",
        ],
      },
    ],
  },

  // {
  //   id: "1",
  //   slug: "sunrise-walk-2026",
  //   shortDescription:
  //     "Guided sunrise walk to discover resident and migratory birds in Sumiran Forest.",
  //   description:
  //     "Join our guided sunrise walk led by local naturalists. You’ll learn bird identification, habitat notes, and enjoy a quiet morning immersed in the forest. Comfortable walking shoes and a light jacket are recommended. Tea and light snacks included.",
  //   images: ["/gallery/riverrafting.jpeg", "/gallery/birds1.jpg"],
  //   startDate: "2026-04-10",
  //   time: "06:00 AM",
  //   location: "Sumiran Forest Trailhead",
  //   price: "INR 499",
  // },

  {
    id: "2",
    slug: "eco-workshop-2026",
    title: "Weekend Eco-Workshop: Living Lightly",
    shortDescription:
      "A two-day workshop on off-grid living, organic farming and low-impact building.",
    description:
      "This two-day intensive introduces practical skills for low-impact living: composting, rainwater harvesting, natural building techniques and organic gardening. Sessions combine short theory, hands-on practice and group reflection.",
    images: ["/about/aboutHero.png", "/gallery/workshop1.jpg", "/gallery/workshop2.jpg"],
    startDate: "2026-05-15",
    endDate: "2026-05-16",
    time: "09:00 AM — 05:00 PM",
    location: "Land's End Commons",
    price: "INR 4999",
  },
  {
    id: "3",
    slug: "antarman-2026",
    title: "ANTARMAN — A Storytelling and Sufi Singing Retreat",
    shortDescription:
      "Three-day immersion into personal storytelling for healing and Sufi singing as inner medicine — 20–22 March 2026, Sumiran Forest (near Bhopal).",
    description:
      `Three-day immersion into Personal Storytelling for Healing and Sufi Singing as Inner Medicine.

Learn Sufi songs for inner healing.
Discover how to tell your personal stories.

Held at Land's End – The Last Resort, Sumiran Forest, this retreat offers forest walks, reflection and soulful circles alongside guided sessions in storytelling and Sufi singing.
`,
    images: ["/events/antarman.jpeg"],
    startDate: "2026-03-20",
    endDate: "2026-03-22",
    time: "Full-day retreat program across three days; mornings: nature & sessions, afternoons: workshops, evenings: singing circles",
    location: "Land's End – The Last Resort, Sumiran Forest, Near Bhopal",
    price: "Early Bird: ₹14,999 (valid till 10 March 2026) • Regular: ₹15,999",
    earlyPrice: "₹14,999",
    regularPrice: "₹15,999",
    earlyBirdDeadline: "2026-03-10",
    seats: 16,
    registrationLink: "https://rzp.io/rzp/fDNN9HW",
    contact: ["", "+91 8109669604"],
    includes: [
      "Storytelling and Sufi singing sessions",
      "All meals during the retreat",
      "Accommodation (double sharing)",
      "Guided forest walks and reflection time",
    ],
    excludes: ["Travel to and from Sumiran Forest"],
    whoFor: [
      "Those seeking healing through story and song",
      "People curious about Sufi singing",
      "Those ready to explore personal narratives in a held environment",
    ],
    sections: [
      {
        title: "Facilitators",
        paragraphs: [
          "Anahita Batra — Vocalist | Sufi Singer",
          "Jyoti Pande — Storyteller | Psychologist",
        ],
      },
      {
        title: "Booking & Important Info",
        bullets: [
          "Limited to 16 seats only",
          "Early Bird Offer: ₹14,999 (Valid till 10 March 2026)",
          "Regular: ₹15,999",
          "To register: https://rzp.io/rzp/fDNN9HW",
          "Contact: +91 8109669604",
        ],
      },
    ],
  },

  {
    id: "4",
    slug: "sumiran-forest-immersion-camp-2026",
    customPagePath: "/sumiran-forest-immersion-camp",
    title: "Sumiran Forest Residential Camp",
    shortDescription:
      "Residential summer camp (ages 10-16) with adventure, learning, and nature immersion in Sumiran Forest.",
    description:
      `A three-day, three-night residential camp designed for children to learn, explore, and grow in a living forest ecosystem.

Sumiran is a 300-acre man-made, living forest created with care and respect for nature. It is a learning ecosystem where children experience nature up close, sustainable living practices, and a slower, mindful way of life.

The camp blends adventure, hands-on learning, creative expression, and community living to build confidence, character, and connection with nature.`,
    images: ["/about/aboutHero.png", "/gallery/kids.jpeg", "/gallery/stargazing.jpeg"],
    startDate: "2026-05-04",
    endDate: "2026-05-07",
    time: "3 days, 3 nights (multiple batches)",
    location: "Land's End - The Last Resort, Sumiran Forest, Near Bhopal",
    price: "INR 9,900 per participant",
    registrationLink: "https://rzp.io/rzp/fnnrvFkZ",
    contact: [" ", "landsend.sumiran@gmail.com"],
    includes: [
      "Stay (air-conditioned shared dormitories)",
      "Food",
      "Expert sessions and workshops",
      "Adventure activities and group experiences",
    ],
    excludes: ["Travel to and from Sumiran Forest"],
    whoFor: [
      "Children ages 10-16",
      "Students seeking confidence, creativity, and nature connection",
      "Families looking for safe, supervised summer learning experiences",
    ],
    sections: [
      {
        title: "Why This Camp",
        paragraphs: [
          "In a fast-paced, screen-driven world, children often miss real-life experiences, confidence in expression, connection with nature, and opportunities to build character.",
          "This camp helps children become more aware, confident, creative, independent, and responsible.",
        ],
      },
      {
        title: "Adventure, Fun, and Play",
        bullets: [
          "Zipline (Day 1)",
          "Shooting activities (Day 2)",
          "Archery (Day 2)",
          "Mud baths (Day 2)",
          "Rural games and traditional sports (Day 3)",
          "Strategy games, team-building exercises, creative challenges",
          "Music, dance, open jamming, stargazing and storytelling",
        ],
      },
      {
        title: "Learning Experience",
        bullets: [
          "Public speaking and storytelling (evenings)",
          "Debates, podcasts, and live sessions",
          "Logical thinking and problem-solving",
          "Organic farming, forest development, and water conservation",
          "Gaushala and biogas production",
          "Yoga, meditation, and mindful living",
        ],
      },
      {
        title: "Nature Immersion",
        bullets: [
          "Guided forest walks and bird watching",
          "Understanding ecosystems and biodiversity",
          "Learning coexistence with wildlife",
          "Practical sustainability exposure and stargazing",
        ],
      },
      {
        title: "Hands-On Creation",
        paragraphs: [
          "Each participant will collect plant samples, learn about them, and create a personal herbarium as a meaningful takeaway.",
        ],
      },
      {
        title: "Stay and Living Experience",
        bullets: [
          "Air-conditioned shared dormitories",
          "Safe and supervised environment",
          "Community living that builds responsibility and independence",
        ],
      },
      {
        title: "Daily Routine Snapshot",
        bullets: [
          "Morning yoga, meditation, and nature walk",
          "Hands-on learning and farm activities",
          "Expert sessions and workshops",
          "Adventure sports and games",
          "Evening storytelling, music, and reflection",
        ],
      },
      {
        title: "Camp Dates (3 Days, 3 Nights)",
        bullets: [
          "4-7 May 2026",
          "7-10 May 2026",
          "11-14 May 2026",
          "14-17 May 2026",
          "25-28 May 2026",
          "28-31 May 2026",
          "1-4 June 2026",
          "4-7 June 2026",
        ],
      },
      {
        title: "Important Information",
        bullets: [
          "Parents/guardians drop participants on Day 1",
          "Pick-up on Day 4",
          "Limited seats per batch",
          "Registration link will be shared soon",
        ],
      },
    ],
  },


  {
  id: "5",
  slug: "starry-nights-retreat-2026",
  customPagePath: "/starry-night",
  title: "Starry Nights: Stargazing & Storytelling Retreat",
  shortDescription:
    "A weekend retreat of stargazing, storytelling, and forest immersion under the night sky.",
  description:
    `Step away from city lights and into a universe of stories and stars at Sumiran Forest.

This two-day retreat brings together the wonder of astronomy and the art of storytelling. Evenings are spent under open skies with expert stargazers from Astrophiles India Club, while days feature immersive storytelling sessions curated by Bharat Storytellers.

Whether you're a beginner or a passionate sky-watcher, this experience offers a rare chance to slow down, connect, and explore the cosmos in a deeply human way.`,
  images: ["/gallery/stargazing.jpeg", "/gallery/campfire.jpg"],
  startDate: "2026-05-02",
  endDate: "2026-05-03",
  time: "Weekend Retreat",
  location: "Land's End - The Last Resort, Sumiran Forest, Near Bhopal",
  price: "Contact for details",
  registrationLink: "https://rzp.io/rzp/c7GlaAb",
  contact: ["landsend.sumiran@gmail.com", "", "+91 8109669604"],
  includes: [
    "Guided stargazing with telescopes",
    "Storytelling sessions",
    "Stay and meals",
    "Forest experience",
  ],
}, 

{
  id: "6",
  slug: "reiki-level-1-workshop-2026",
  registrationLink: "https://rzp.io/rzp/8AloDe1",
  customPagePath: "/reiki",
  title: "Reiki Level 1 Workshop",
  shortDescription:
    "Learn the foundations of Reiki healing with international Reiki Master Paula Horan.",
  description:
    `Join an intimate Level 1 Reiki certification workshop guided by internationally renowned Reiki Master Paula Horan.

Set in the peaceful environment of Sumiran Forest, this workshop introduces the core principles of Reiki — energy healing, balance, and self-awareness.

Participants will gain practical knowledge, attunement, and a deeper connection with their own healing capabilities.`,
  images: ["/gallery/mediation.jpeg", "/gallery/lake_View.jpeg"],
  startDate: "2026-05-09",
  endDate: "2026-05-10",
  time: "09:00 AM — 05:00 PM",
  location: "Land's End - The Last Resort, Sumiran Forest, Near Bhopal",
  price: "Contact for details",
  includes: [
    "Level 1 Reiki certification",
    "Guided sessions by Paula Horan",
    "Stay and meals",
    "Workshop materials",
  ],
}, 

{
  id: "7",
  slug: "life-without-medicine-retreat-2026",
  pdfUrl: "/pdfs/Life-Without-Medicine.pdf",
  customPagePath: "/life-without-medicine-retreat",
  title: "Life Without Medicine",
  shortDescription:
    "A four-day stay-in retreat at Land's End, Sumiran Forest, on how air, food, sunlight, water, movement and rest shape everyday health.",
  description:
    `Four days in a forest, guided by Dr. Ranjana Garg and Dr. Monika Gupta.

Life Without Medicine is a stay-in retreat at Land's End, Sumiran Forest, near Bhopal. It is a way of living you can understand, follow and take home: clean air, mineral-rich water, sunlight, farm-fresh food, movement and rest.

23–26 January 2027, over the Republic Day weekend. Fully residential, ages 15 to 90, from ₹23,000 per person including shared accommodation, all meals, every session and activity.`,
  images: [
    "/events/life-without-medicine/2027/hero.jpg",
    "/events/life-without-medicine/2027/session.jpg",
    "/events/life-without-medicine/2027/yoga.jpg",
    "/events/life-without-medicine/2027/thali.jpg",
  ],
  startDate: "2027-01-23",
  endDate: "2027-01-26",
  time: "3 nights, 4 days",
  location: "Land's End, The Last Resort, Sumiran Forest, Near Bhopal",
  price: "From ₹23,000 per person",
  registrationLink: "https://forms.gle/PGXA6w6dJYWZ6WX88",
  contact: ["+91 81096 69604"],
  includes: [
    "Shared accommodation",
    "All meals",
    "Every session and activity",
  ],
},

{
  id: "11",
  slug: "geminid-meteor-shower-night-2026",
  title: "Geminid Meteor Shower Night",
  shortDescription:
    "Watch one of the year's richest meteor showers from a dark forest sky, with telescopes, a bonfire and a warm dinner. Check in 12 PM, check out 11 AM.",
  description:
    "Watch one of the year's richest meteor showers from a dark forest sky, with telescopes, a bonfire and a warm dinner. Check in 12 PM, check out 11 AM.",
  images: ["/gallery/stargazing.jpeg"],
  startDate: "2026-12-13",
  endDate: "2026-12-14",
  time: "Overnight. Check in 12 PM, check out 11 AM.",
  location: "Land's End — The Last Resort, Sumiran Forest, Near Bhopal",
  price: "From ₹2,000 per person, including stay, meals and activities",
},

// {
//   id: "9",
//   slug: "summer-camp-batch-2-2026",
//   title: "Sumiran Forest Residential Summer Camp — Batch 2",
//   shortDescription:
//     "5-day residential forest camp for children (ages 10–16) with adventure and learning.",
//   description:
//     "Same program as Batch 1 with extended duration and immersive activities in Sumiran Forest.",
//   images: ["/gallery/kids.jpeg"],
//   startDate: "2026-05-27",
//   endDate: "2026-05-31",
//   time: "5 Days / 4 Nights",
//   location: "Land's End - The Last Resort, Sumiran Forest, Near Bhopal",
//   price: "INR 9,900 per participant",
// }, 


// {
//   id: "10",
//   slug: "summer-camp-batch-3-2026",
//   title: "Sumiran Forest Residential Summer Camp — Batch 3",
//   shortDescription:
//     "4-day residential forest camp for children (ages 10–16).",
//   description:
//     "Same program as previous batches with a focus on nature immersion, creativity, and life skills.",
//   images: ["/gallery/kids.jpeg"],
//   startDate: "2026-06-04",
//   endDate: "2026-06-07",
//   time: "4 Days / 3 Nights",
//   location: "Land's End - The Last Resort, Sumiran Forest, Near Bhopal",
//   price: "INR 9,900 per participant",
// }


];
