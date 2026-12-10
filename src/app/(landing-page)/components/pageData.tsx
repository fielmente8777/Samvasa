import { contact } from "@/utils/constent";
import {
  BagIcon,
  BoltIcon,
  CardIcon,
  ChefIcon,
  CupIcon,
  ElevatorIcon,
  FamilyIcon,
  HospitalIcon,
  InterviewIcon,
  LaundryIcon,
  LeafIcon,
  NoSmokingIcon,
  ParkingIcon,
  PoolIcon,
  SnowIcon,
  WifiIcon,
} from "@/utils/designIcons";
import {
  LuBriefcase,
  LuCar,
  LuClock,
  LuFlame,
  LuHeart,
  LuMail,
  LuMessageCircle,
  LuPhone,
  LuSprout,
  LuStar,
  LuSun,
  LuSunrise,
  LuTag,
  LuUsers,
  LuUtensils,
  LuHouse,
  LuBuilding2,
} from "react-icons/lu";

const a = (hash: string) => `/assets/${hash}.jpg`;

export const landingPageData = {
  hero: {
    slides: [
      { src: a("0ae3f4ec30a752f808b9df52c4ed83ba"), alt: "Private pool at Samvasa by the Sea, lit up at dusk" },
      { src: a("f6613dc86e7d2f3e9fc43200a68b5096"), alt: "Private pool lined with coconut palms" },
      { src: a("314ee5f2e20cfa679f3cc32225e7ec14"), alt: "The villa on its lawn" },
      { src: a("72d9035607b8124cb4f2228e43c0790b"), alt: "Dining table on the shaded verandah" },
      { src: a("3759374b83aca7e1bb5ce0728a11d577"), alt: "The villa at dusk" },
    ],
    logo: "/assets/6c29cdea1d9a7844e2b8a1bd24642f2b.png",
    eyebrow: "Samvasa by the Sea · Private villa on the ECR",
    title: "A private pool villa on the ECR, all to yourselves",
    description:
      "About 20 acres of farmland at Marakkanam, a private pool and an in-house chef, for your group of up to 12.",
    // TODO: point back to the booking engine once WhatsApp booking is no longer needed
    bookUrl: contact.waText("Hi Samvasa, I'd like to book a stay"),
    chips: [
      { icon: <LuStar />, text: "4.4 on Google" },
      { icon: <LuTag />, text: "From ₹18,500 a night" },
      { icon: <LuUsers />, text: "Up to 12 guests" },
    ],
  },

  highlights: [
    { icon: <LuSprout />, title: "20 acres", text: "of paddy and coconut grove", textMobile: "of farmland" },
    { icon: <PoolIcon />, title: "Private pool", text: "for your group only", textMobile: "for your group" },
    { icon: <ChefIcon />, title: "In-house chef", text: "meals cooked at the villa", textMobile: "meals at the villa" },
    { icon: <LuUsers />, title: "Up to 12 guests", titleMobile: "Up to 12", text: "in one private villa", textMobile: "guests, one villa" },
    { icon: <LuStar />, title: "4.4 on Google", text: "rated by our guests", textMobile: "guest rating" },
  ],

  stays: {
    eyebrow: "Discover Samvasa",
    title: "Two stays, one warm welcome",
    description:
      "A private villa on the East Coast Road for weekends with your people, and calm, practical rooms in Anna Nagar for the days you need to be in the city.",
    descriptionMobile: "A private villa on the ECR, and calm rooms in Anna Nagar for the days you need the city.",
    cards: [
      {
        image: a("314ee5f2e20cfa679f3cc32225e7ec14"),
        location: "Marakkanam · East Coast Road",
        locationMobile: "Marakkanam · ECR",
        name: "Samvasa by the Sea",
        tag: "Private villa",
        text: "The whole villa for your group: about 20 acres, a private pool and an in-house chef.",
        textMobile: "The whole villa: about 20 acres, a private pool and an in-house chef.",
        icon: <LuHouse />,
        dark: true,
        features: [
          { icon: <LuUsers />, text: "Up to 12 guests", textMobile: "Up to 12" },
          { icon: <CupIcon />, text: "Breakfast included", textMobile: "Breakfast" },
          { icon: <PoolIcon />, text: "Private pool" },
        ],
        price: "From ₹18,500",
        priceNote: "/ night + taxes",
        photos: "#villa-gallery",
        book: contact.waText("Hi Samvasa, I'd like to book Samvasa by the Sea"),
      },
      {
        image: a("ed7086f1f111c3ac2980932381abe19b"),
        location: "Anna Nagar East · Chennai",
        locationMobile: "Anna Nagar East",
        name: "Samvasa City Edition",
        tag: "City rooms",
        text: "Clean, practical rooms for family visits, hospital stays, interviews and work trips.",
        textMobile: "Clean rooms for family visits, hospital stays, interviews and work trips.",
        icon: <LuBuilding2 />,
        dark: false,
        features: [
          { icon: <LuUsers />, text: "Up to 3 guests a room", textMobile: "Up to 3 a room" },
          { icon: <ElevatorIcon />, text: "Elevator" },
          { icon: <WifiIcon />, text: "Wi-Fi" },
        ],
        price: "From ₹3,000",
        priceNote: "/ night · room only",
        photos: "#city-gallery",
        book: contact.waText("Hi Samvasa, I'd like to book a room at Samvasa City Edition"),
      },
    ],
  },

  villa: {
    eyebrow: "Samvasa by the Sea",
    tag: "Private villa · Marakkanam, ECR",
    tagMobile: "Private villa · Marakkanam",
    title: "Your own villa, with a private pool",
    description:
      "One villa on about 20 acres of paddy fields and coconut grove at Naravakkam, off the East Coast Road. Book it and the gate, the lawns, the pool and the chef's kitchen are yours.",
    descriptionMobile:
      "One villa on about 20 acres of paddy fields and coconut grove at Naravakkam, off the East Coast Road. The gate, lawns, pool and chef's kitchen are yours.",
    details: [
      { label: "Check-in", value: "12 PM" },
      { label: "Check-out", value: "11 AM" },
      { label: "Guests", value: "Up to 12" },
    ],
    book: { label: "Book the villa", link: contact.bookVilla },
    ask: {
      label: "Ask on WhatsApp",
      link: contact.waText("Hi Samvasa, I'd like dates and rates for the villa"),
    },
    amenitiesTitle: "At the villa",
    amenities: [
      { icon: <PoolIcon />, text: "Private pool" },
      { icon: <CupIcon />, text: "Breakfast included" },
      { icon: <ChefIcon />, text: "In-house chef" },
      { icon: <LeafIcon />, text: "Gardens & farm" },
      { icon: <SnowIcon />, text: "Air-conditioned rooms", textMobile: "AC rooms" },
      { icon: <WifiIcon />, text: "Wi-Fi" },
      { icon: <ParkingIcon />, text: "On-site parking" },
      { icon: <BoltIcon />, text: "24-hr power backup", textMobile: "Power backup" },
    ],
    image: a("5360000db2cc4e60efc56dc1064419b8"),
    galleryTitle: "Gallery · Samvasa by the Sea",
    gallery: {
      All: [
        { src: a("f6613dc86e7d2f3e9fc43200a68b5096"), alt: "Private pool lined with coconut palms" },
        { src: a("ed6dee94c6dd69cb49774f69c56795ac"), alt: "Living room with a long low sofa and brass lamps" },
        { src: a("d5df4607e3ae1f2b831babfa0022a1b3"), alt: "Bedroom with a carved wooden bed" },
        { src: a("aa44c61bd5ffc64436265016bb3e85d5"), alt: "Lotus pond on the farm" },
        { src: a("5815815e0b54ae7a120e97ccdfba1f27"), alt: "Upstairs hall under a timber roof" },
        { src: a("0ae3f4ec30a752f808b9df52c4ed83ba"), alt: "Pool lit up at dusk" },
        { src: a("72d9035607b8124cb4f2228e43c0790b"), alt: "Dining table on the shaded verandah" },
        { src: a("ba82a591722b092ab918c3f4c1f743f7"), alt: "Stone bathroom with round mirrors" },
        { src: a("314ee5f2e20cfa679f3cc32225e7ec14"), alt: "The villa on its lawn" },
      ],
      Pool: [
        { src: a("0ae3f4ec30a752f808b9df52c4ed83ba"), alt: "Pool lit up at dusk" },
        { src: a("f6613dc86e7d2f3e9fc43200a68b5096"), alt: "Private pool lined with coconut palms" },
        { src: a("5360000db2cc4e60efc56dc1064419b8"), alt: "Pool and sun deck" },
        { src: a("c3ff9b464efa07c0bd03760d8ca08837"), alt: "Pool with loungers and umbrellas" },
        { src: a("eaa58e3bf7d599710337c95f53a873e5"), alt: "Pool at night" },
      ],
      Outdoors: [
        { src: a("95386dbb99be96fdc8e0204d389e3aec"), alt: "The villa and its lawn" },
        { src: a("314ee5f2e20cfa679f3cc32225e7ec14"), alt: "Two-storey villa with tiled roofs" },
        { src: a("aa44c61bd5ffc64436265016bb3e85d5"), alt: "Lotus pond on the farm" },
        { src: a("da9178628f004ea3b955cc03248b472c"), alt: "Garden with a stone sculpture" },
        { src: a("3759374b83aca7e1bb5ce0728a11d577"), alt: "The villa at dusk" },
      ],
      "Living spaces": [
        { src: a("ed6dee94c6dd69cb49774f69c56795ac"), alt: "Living room with a long low sofa" },
        { src: a("5815815e0b54ae7a120e97ccdfba1f27"), alt: "Upstairs hall under a timber roof" },
        { src: a("8327d9d064cc214c9c1486ae9e735b26"), alt: "Lounge with a gold mural" },
        { src: a("72d9035607b8124cb4f2228e43c0790b"), alt: "Dining table on the verandah" },
        { src: a("7f1bcf7123578a2d250310285c3992b3"), alt: "Carved timber ceiling" },
      ],
      "Bedrooms & baths": [
        { src: a("d5df4607e3ae1f2b831babfa0022a1b3"), alt: "Bedroom with a carved wooden bed" },
        { src: a("9daa8a9be6ab565fffee029bfe6307c5"), alt: "Bedroom with red cushions" },
        { src: a("8d35e266f05dce49be97170b4b28b4bc"), alt: "Bedroom with brass wall plates" },
        { src: a("c925c6e72d8ec481579cf2dfcb31972b"), alt: "Stone-walled shower" },
        { src: a("ba82a591722b092ab918c3f4c1f743f7"), alt: "Bathroom with round mirrors" },
      ],
    },
  },

  weekend: {
    eyebrow: "Your weekend at Samvasa",
    eyebrowMobile: "Your weekend",
    title: "Sunrise over the paddy. Bonfire by night.",
    titleMobile: "Sunrise on the farm. Bonfire by night.",
    description: "The chef takes care of everything in between.",
    items: [
      { image: a("aa44c61bd5ffc64436265016bb3e85d5"), icon: <LuSunrise />, time: "Morning", title: "Walk the farm at sunrise", text: "Lotus ponds, paddy and coconut grove, with coffee waiting when you're back." },
      { image: a("72d9035607b8124cb4f2228e43c0790b"), icon: <LuUtensils />, time: "Midday", title: "The chef's table", text: "Long lunches on the verandah, cooked in the villa kitchen by your own chef." },
      { image: a("f6613dc86e7d2f3e9fc43200a68b5096"), icon: <LuSun />, time: "Afternoon", title: "The pool is all yours", text: "Swim, nap under the umbrellas, start the music. No one else is booked in." },
      { image: a("af9721de4f5bb16e073ef8b5edeb269a"), icon: <LuFlame />, time: "Night", title: "Bonfire under the stars", text: "Birthdays, reunions, anniversaries: the lawn becomes your party." },
    ],
  },

  packages: {
    eyebrow: "Ways to stay",
    title: "Pick your kind of getaway",
    description: "Rates depend on dates and group size. Message the host for a quote.",
    descriptionMobile: "Rates depend on dates and group size.",
    note: "Tap one to get a quote on WhatsApp.",
    items: [
      { icon: <LuFlame />, tag: "Fri – Sun · groups", title: "Villa Weekend", text: "Two nights for friends and family of 8–12: pool, bonfire and the chef's table.", textMobile: "Two nights for 8–12: pool, bonfire, chef's table.", link: contact.waText("Villa Weekend enquiry") },
      { icon: <LuBriefcase />, tag: "Midweek · teams", title: "Farm Offsite", text: "Team days close to Chennai with space to work, a pool to unwind and meals sorted.", textMobile: "Work, swim and eat well, close to Chennai.", link: contact.waText("Farm Offsite enquiry") },
      { icon: <LuHeart />, tag: "Midweek · couples & families", tagMobile: "Midweek · couples", title: "Quiet Midweek", text: "The same villa and chef at a slower pace, for two or a small family.", textMobile: "The villa and chef at a slower pace.", link: contact.waText("Midweek stay enquiry") },
      { icon: <LuCar />, tag: "2 nights · day trip", title: "Pondy + Farm", text: "Two nights on the farm with a day out in Pondicherry, a short drive down the coast.", textMobile: "Two farm nights and a day in Pondicherry.", link: contact.waText("Pondy + Farm enquiry") },
    ],
  },

  city: {
    eyebrow: "Samvasa City Edition",
    tag: "City rooms · Anna Nagar East, Chennai",
    tagMobile: "City rooms · Anna Nagar",
    title: "A calm base in the city",
    description:
      "Clean, practical rooms on the second floor of a residence in Anna Nagar East, for the days you need to be in north Chennai.",
    descriptionMobile: "Clean, practical rooms in Anna Nagar East, for the days you need to be in north Chennai.",
    image: a("e30c5820fa935ab8a96c8e87e66b1259"),
    amenitiesTitle: "In every room",
    amenities: [
      { icon: <WifiIcon />, text: "Wi-Fi" },
      { icon: <ElevatorIcon />, text: "Elevator" },
      { icon: <LaundryIcon />, text: "Laundry" },
      { icon: <BoltIcon />, text: "24-hr power backup", textMobile: "Power backup" },
      { icon: <NoSmokingIcon />, text: "Non-smoking rooms", textMobile: "Non-smoking" },
      { icon: <CardIcon />, text: "Cashless payment" },
    ],
    staysForTitle: "Guests stay for",
    staysFor: [
      { icon: <FamilyIcon />, text: "Family visits" },
      { icon: <HospitalIcon />, text: "Hospital visits" },
      { icon: <InterviewIcon />, text: "Interviews" },
      { icon: <BagIcon />, text: "Work trips" },
    ],
    details: [
      { label: "From", value: "₹3,000" },
      { label: "Guests", value: "Up to 3" },
      { label: "Check-in", value: "12 PM" },
    ],
    book: { label: "Book City Edition", link: contact.bookCity },
    call: { label: "Call to book", link: contact.callCta },
    galleryTitle: "Gallery · Samvasa City Edition",
    gallery: {
      All: [
        { src: a("ed7086f1f111c3ac2980932381abe19b"), alt: "Double bedroom with framed art" },
        { src: a("72eca1df949e0e5c64043b1675c8fe6f"), alt: "Living room with two sofas" },
        { src: a("d03eea975e5f89a3e1781895ddb181b8"), alt: "Dining table for six" },
        { src: a("aad50a01a1cdeebfe7c2e8244befa01c"), alt: "Twin bedroom" },
        { src: a("6ff8c578e25a17beb720719b18677cdb"), alt: "Double bedroom with a wardrobe" },
        { src: a("3c40fc6c2e402abdc704e4ac0466a617"), alt: "Dining area with a peacock painting" },
        { src: a("7f15fe7540525de2b5c84b13074073a5"), alt: "Kitchen counter with a stove" },
        { src: a("e30c5820fa935ab8a96c8e87e66b1259"), alt: "Bright living room" },
        { src: a("1b2d0a6786f1ebb46b0d3a0ed0775216"), alt: "Bedroom with a teal rug" },
      ],
      Bedrooms: [
        { src: a("ed7086f1f111c3ac2980932381abe19b"), alt: "Double bedroom with framed art" },
        { src: a("aad50a01a1cdeebfe7c2e8244befa01c"), alt: "Twin bedroom" },
        { src: a("6ff8c578e25a17beb720719b18677cdb"), alt: "Double bedroom with a wardrobe" },
        { src: a("1b2d0a6786f1ebb46b0d3a0ed0775216"), alt: "Bedroom with a teal rug" },
        { src: a("7c934f332cf1889e46da679aeb02a4a1"), alt: "Bedroom with sheer curtains" },
      ],
      "Living & dining": [
        { src: a("72eca1df949e0e5c64043b1675c8fe6f"), alt: "Living room with two sofas" },
        { src: a("d03eea975e5f89a3e1781895ddb181b8"), alt: "Dining table for six" },
        { src: a("e30c5820fa935ab8a96c8e87e66b1259"), alt: "Bright living room" },
        { src: a("3c40fc6c2e402abdc704e4ac0466a617"), alt: "Dining area with a peacock painting" },
        { src: a("768252a99daea5548758f4855dc513eb"), alt: "Dining by the window" },
      ],
    },
  },

  bookDirect: {
    image: a("af9721de4f5bb16e073ef8b5edeb269a"),
    eyebrow: "Why book direct",
    title: "Book direct, get more",
    items: [
      { icon: <LuTag />, title: "Best rate", text: "Lower than any booking site, every time.", textMobile: "Lower than booking sites." },
      { icon: <LuClock />, title: "Late checkout", text: "Stay on for one more swim or one more coffee.", textMobile: "One more swim before you go." },
      { icon: <LuMessageCircle />, title: "Talk to the host", text: "Dates, menus and plans, sorted on WhatsApp.", textMobile: "Plans sorted on WhatsApp." },
    ],
    button: { label: "Book direct", link: contact.bookVilla },
  },

  reviews: {
    eyebrow: "What guests say",
    rating: "4.4",
    ratingLabel: "Guest rating on Google · Samvasa by the Sea",
    items: [
      { name: "Sasi Venkatesh M", text: "Beautiful property, we visited as a group of 11 people and had a great stay at this place. Well maintained, clean toilets and bed. The care takers were so kind and helpful throughout our stay.", source: "Google review" },
      { name: "Mathangi Au", text: "Best hangout place for weekend with family. The rooms and facilities gave a luxury feel. Created lot of beautiful memories. House keeping and service gave special feel to all of us. The chef gave a tasty and hygienic food.", source: "Google review" },
      { name: "Anchal Agarwal", text: "Beautiful property located by the sea. Very aesthetically done up with courteous staff. The food was fabulous and made as per our requirements. We had fun in the pool along with visiting the paddy fields and the beach. Pondicherry is also 45 mins away. Highly recommend if you want to take a break and relax for a couple of days.", source: "Google review" },
      { name: "Ankit Agarwal", text: "We have been to Samvasa three times already and it's been a thoroughly enjoyable experience. It was the perfect getaway for a break in close proximity to Pondicherry and Auroville which is an added bonus!! The house is stunning with beautifully designed rooms and the surrounding farms, beach and the pool are a great way to unwind! The food was probably the highlight of it all. Loved every meal that was prepared by the chef, catering to our dietary requirements. The staff was extremely warm and welcoming and can't wait to go back for another trip!!", source: "Google review" },
      { name: "Jana Zbacnik", text: "This property is a true gem, boasting superb architecture and exquisite décor that seamlessly blend luxury with comfort. Nestled in a serene location, it offers an atmosphere of complete tranquillity, perfect for relaxation. The close access to the sea adds a touch of magic, making it an ideal retreat for beach lovers and anyone seeking a peaceful escape.", source: "Google review" },
      { name: "Avanti Pethe", text: "Wonderful stay in a beautiful setting. The hospitality, food and amenities including the swimming pool made our holiday memorable! A great stay option if visiting Pondicherry / ECR / Auroville. Must visit!", source: "Google review" },
      { name: "Varun Alagar", text: "This place is an experience-getaway. Best location with almost a private beach. Beautiful architecture and peaceful farms around.", source: "Google review" },
    ],
  },

  location: {
    eyebrow: "Getting here",
    title: "Easy to reach, from the city or the coast",
    places: [
      {
        icon: <LuHouse />,
        name: "Samvasa by the Sea",
        address: "Near Ayyanar Statue, Naravakkam Village, Marakkanam, Tamil Nadu 604303",
        distances: [
          { icon: <LuCar />, from: "From Chennai", value: "~120 km · about 2½ hrs" },
          { icon: <LuCar />, from: "From Pondicherry", value: "~35 km · under an hour" },
        ],
      },
      {
        icon: <LuBuilding2 />,
        name: "Samvasa City Edition",
        address: "2nd Floor, 47, 7th Street, J Block, Anna Nagar East, Chennai 600102",
        distances: [],
      },
    ],
  },

  faq: {
    eyebrow: "FAQs",
    title: "Questions, answered",
    description: "Can't find what you need? The host is a message away.",
    contacts: [
      { icon: <LuMessageCircle />, label: `WhatsApp ${contact.phoneLabel}`, link: contact.WhatsappCta },
      { icon: <LuPhone />, label: `Call ${contact.phoneLabel}`, link: contact.callCta },
      { icon: <LuMail />, label: contact.email, link: `mailto:${contact.email}` },
    ],
    items: [
      { q: "What are the check-in and check-out times?", a: "Check-in is from 12 PM and check-out is by 11 AM at both Samvasa by the Sea and Samvasa City Edition. Book direct to get a late checkout." },
      { q: "How many guests can stay at the villa?", a: "Samvasa by the Sea is booked by one group at a time, for up to 12 guests. The pool, lawns and kitchen are yours for the stay." },
      { q: "Is food included?", a: "Breakfast is included in the villa's standard rate. Lunch and dinner can be cooked by the in-house chef: ask the host for the menu and rates when you book." },
      { q: "What does the villa rate cover?", a: "From ₹18,500 a night plus taxes for the whole villa with breakfast. Rates change with dates and group size; the booking page always shows the live price." },
      { q: "What is the cancellation policy?", a: "Cancel at least 10 days before check-in for a 50% refund. Cancellations within 10 days of check-in and no-shows are not refunded. Refunds are processed in 7 to 10 business days." },
      { q: "How do I get to Samvasa by the Sea?", a: "The villa is at Naravakkam, near Marakkanam on the East Coast Road: about 120 km from Chennai and about 35 km from Pondicherry. The host shares the exact location pin when you book." },
      { q: "What facilities does the villa have?", a: "A private pool, gardens and farm, air-conditioned rooms, Wi-Fi, on-site parking, room service and 24-hour power backup." },
      { q: "Who is Samvasa City Edition for?", a: "Anyone who needs a comfortable base in Anna Nagar East: family visits, hospital stays, interviews and work trips. Rooms take up to 3 guests and start at ₹3,000 a night, room only." },
    ],
  },

  finalCta: {
    image: a("3759374b83aca7e1bb5ce0728a11d577"),
    title: "Tell us your dates",
    description: "Share your group and occasion. The host comes back with availability and a rate.",
  },
};
