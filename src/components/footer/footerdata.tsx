import { contact } from "@/utils/constent";

export const footerData = {
  logo: "/assets/6c29cdea1d9a7844e2b8a1bd24642f2b.png",
  tagline: "A private villa on the ECR and calm rooms in Anna Nagar.",
  stays: [
    {
      name: "Samvasa by the Sea",
      address: "Near Ayyanar Statue, Naravakkam Village, Viluppuram, Tamil Nadu 604303",
      mapLink: "https://www.google.com/maps/search/?api=1&query=Samvasa+by+the+Sea+Naravakkam+Viluppuram+Tamil+Nadu+604303",
      link: contact.waText("Hi Samvasa, I'd like to book Samvasa by the Sea"),
      cta: "Book the villa →",
    },
    {
      name: "Samvasa City Edition",
      address: "2nd Floor, 47, 7th St, J Block, Anna Nagar East, Chennai 600102",
      mapLink: "https://www.google.com/maps/search/?api=1&query=Samvasa+City+Edition+47+7th+St+J+Block+Anna+Nagar+East+Chennai+600102",
      link: contact.waText("Hi Samvasa, I'd like to book a room at Samvasa City Edition"),
      cta: "Book a room →",
    },
  ],
};
