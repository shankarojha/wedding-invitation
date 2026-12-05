export const wedding = {
  couple: { bride: "Susmita", groom: "Shankar" },
  dates: {
    wedding: "2027-02-22",
    reception: "2027-02-24",
  },
  venue: {
    name: "Venue to be announced",
    address: "Details to follow",
    mapUrl: "",
  },
  content: {
    bengaliBlessing: "শুভ বিবাহ",
    invitation: "With the blessings of our families, we joyfully invite you to celebrate the wedding of",
    closing: "Your presence and blessings will make our celebration complete.",
  },
  traditions: [
    {
      id: "holud",
      bengali: "গায়ে হলুদ",
      eyebrow: "Blessings in turmeric",
      title: "Gaye Holud",
      description:
        "Warmth, laughter, and fragrant turmeric paste bring family and friends together before the wedding vows.",
      svg: "gaye-holud",
      number: "01",
      hint: "Tap to replay",
    },
    {
      id: "drishti",
      bengali: "শুভ দৃষ্টি",
      eyebrow: "The auspicious first gaze",
      title: "Subho Drishti",
      description:
        "Behind sacred paan leaves, the bride parts the veil for her first joyful glance at the groom.",
      svg: "subho-drishti",
      number: "02",
      hint: "Tap to replay",
    },
    {
      id: "sindoor",
      bengali: "সিঁদুর দান",
      eyebrow: "A lifelong promise",
      title: "Sindur Daan",
      description:
        "A sacred touch of vermilion marks the beginning of their shared life with love, grace, and devotion.",
      svg: "sindur-daan",
      number: "03",
      hint: "Tap to replay",
    },
    {
      id: "shola",
      bengali: "টোপর ও মুকুট",
      eyebrow: "Handcrafted shola crowns",
      title: "Topor & Mukut",
      description:
        "Delicate white sholapith crowns adorn the Bor and Kone, symbolizing purity, heritage, and auspicious beginnings.",
      svg: "shola",
      number: "04",
    },
  ],
  celebrations: [
    {
      id: "bibaho",
      bengali: "শুভ বিবাহ",
      eyebrow: "The Wedding Ceremony",
      name: "Subho Bibaho",
      date: "2027-02-22",
      note: "Saat Paak, Subho Drishti, Mala Bodol & Sindur Daan",
    },
    {
      id: "boubhat",
      bengali: "বৌভাত",
      eyebrow: "The Wedding Reception",
      name: "Bou Bhat",
      date: "2027-02-24",
      note: "An evening of warmth, feast, and celebration together",
    },
  ],
  design: {
    ivory: "#FBF6EC",
    ivorySoft: "#F3E8D5",
    ivoryCard: "#FFFDF8",
    maroon: "#6A1019",
    maroonDark: "#38060C",
    maroonLight: "#8B1D26",
    sindoor: "#B42224",
    gold: "#C7942E",
    goldLight: "#EBD082",
    goldDark: "#8C6117",
    ink: "#2D1412",
    inkMuted: "#6D4942",
    cream: "#FBF6EC",
    red: "#B42224",
    green: "#3F6A35",
    holud: "#E3A018",
  },
};

export function formatDate(date) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
