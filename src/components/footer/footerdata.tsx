import { contact } from "@/utils/constent";

// opens Google Maps at the address shown on samvasa.com
const mapSearch = (address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

export const footerData = {
  logo: "/assets/6c29cdea1d9a7844e2b8a1bd24642f2b.png",
  tagline: "A private villa on the ECR and calm rooms in Anna Nagar.",
  stays: [
    {
      name: "Samvasa by the Sea",
      address: "Nr. Ayyanar Statue, Dindivanam Taluk, Naravakkam Village, Viluppuram, Tamil Nadu – 604303",
      mapLink: mapSearch("Ayyanar Statue, Naravakkam Village, Dindivanam Taluk, Viluppuram, Tamil Nadu 604303"),
      link: contact.waText("Hi Samvasa, I'd like to book Samvasa by the Sea"),
      cta: "Book the villa →",
    },
    {
      name: "Samvasa City Edition",
      address: "2nd Floor, 47, 7th St, J Block, Annanagar East, Chennai, Tamil Nadu 600102",
      mapLink: mapSearch("47, 7th St, J Block, Annanagar East, Chennai, Tamil Nadu 600102"),
      link: contact.waText("Hi Samvasa, I'd like to book a room at Samvasa City Edition"),
      cta: "Book a room →",
    },
  ],
};
