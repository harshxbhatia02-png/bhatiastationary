export const CONTACT = {
  phonePrimary: "+919914022337",
  phoneSecondary: "+919814664073",
  printerDirector: "+916280293929",
  printerDirectorDisplay: "6280293929",
  whatsapp:
    "https://wa.me/919814664073?text=Hello%21+I+want+to+enquire+about+your+services.",
  mapEmbedSrc:
    "https://www.google.com/maps?q=31.6254187,74.8424886&hl=en&z=17&output=embed",
  mapLink:
    "https://www.google.com/maps/place/Bhatia+Stationery+%26+Binding/@31.6254187,74.8399137,17z",
};

export type ServiceCategory = {
  id: string;
  label: string;
  eyebrow: string;
  tagline: string;
  items: string[];
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "binding",
    label: "Stationery & Binding",
    eyebrow: "Ledger 01",
    tagline: "Our founding trade — every kind of stationery, bound to last.",
    items: [
      "Complete range of stationery products",
      "Specialists in all kinds of book binding",
      "Thesis, project & register binding",
      "Spiral, hardcover & side-stitch binding",
    ],
  },
  {
    id: "printing",
    label: "Custom Business Printing",
    eyebrow: "Ledger 02",
    tagline: "Bill books and registers, printed to your exact office format.",
    items: [
      "Custom bill books & cash memos",
      "Office registers and pads",
      "Challan books",
      "Duplicate, triplicate & original formats",
    ],
  },
  {
    id: "digital",
    label: "Digital & Printing Hub",
    eyebrow: "Ledger 03",
    tagline: "High-speed photostat and printing while you wait.",
    items: [
      "High-speed photostat",
      "Document printing",
      "Email prints",
      "Scanning services",
      "High-quality photo frames",
    ],
  },
  {
    id: "citizen",
    label: "Digital Citizen Services & Typing",
    eyebrow: "Ledger 04",
    tagline: "Government paperwork and multi-language typing, handled for you.",
    items: [
      "Typing in English, Punjabi & Hindi",
      "Online form filling assistance",
      "Aadhaar card download",
      "Voter ID, PAN card & Driving Licence applications",
    ],
  },
];
