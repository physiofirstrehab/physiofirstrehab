// All text in src/content is taken from the current physiofirstrehab.co.uk, with only spelling fixed.
export const site = {
  name: "Physio First Rehab",
  legalName: "First Rehabilitation and Physiotherapy Centre Ltd",
  location: "Ilford, Essex",
  address: ["389 Cranbrook Road", "Ilford, Essex", "IG1 4UH"],
  phone: "020 8518 5341",
  phoneHref: "tel:+442085185341",
  // TODO: confirm. This is the mobile on the current contact page; the appointments page lists 0787 321 3773.
  mobile: "0795 758 5115",
  hours: [
    { days: "Monday-Friday", time: "09.30am to 7.00pm" },
    { days: "Saturday", time: "10.30am to 4.00pm" },
    { days: "Sunday", time: "Closed" },
  ],
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d2479.890143639864!2d0.0636336!3d51.5702474!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8a6ee89eff5fb%3A0xf5333fa92e80a37b!2s389+Cranbrook+Rd!5e0!3m2!1sen!2s!4v1394205690225",
  insurers: ["AVIVA", "SimplyHealth", "STANDARD LIFE", "AXA-PPP", "PruHealth", "CIGNA", "BUPA"],
};

export const nav = [
  { href: "/treatments", label: "Treatments" },
  { href: "/appointments", label: "Appointments" },
  { href: "/treatments/home-care-services", label: "Home visits" },
  { href: "/rooms", label: "Rooms" },
  { href: "/team", label: "Team" },
  { href: "/contact", label: "Contact Us" },
];
