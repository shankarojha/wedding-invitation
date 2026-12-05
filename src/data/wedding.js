export const wedding = {
  couple: { bride: "Susmita", groom: "Shankar" },
  dates: {
    wedding: "2027-02-22",
    reception: "2027-02-24",
  },
  venues: [
    {
      id: "bibaho",
      bengali: "শুভ বিবাহ",
      title: "Shubho Bibaho",
      date: "2027-02-22",
      place: "Wedding Venue",
      address: "Tap below for the wedding location on Google Maps",
      mapUrl: "https://maps.app.goo.gl/XsiTsFCA4Dq7PjaKA",
    },
    {
      id: "bodhuboron",
      bengali: "বধূ বরণ",
      title: "Bodhu Boron",
      date: "2027-02-24",
      place: "Reception Venue",
      address: "Tap below for the reception location on Google Maps",
      mapUrl: "https://share.google/cloNvOLIHdnnM6KKM",
    },
  ],
  music: {
    youtubeId: "gSq6NW4n2_w",
    startSeconds: 56,
    volume: 50,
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
    },
    {
      id: "drishti",
      bengali: "শুভ দৃষ্টি",
      eyebrow: "The auspicious first gaze",
      title: "Shubho Drishti",
      description:
        "Behind sacred paan leaves, the bride parts the veil for her first joyful glance at the groom.",
      svg: "subho-drishti",
      number: "02",
    },
    {
      id: "mala",
      bengali: "মালা বদল",
      eyebrow: "A promise exchanged",
      title: "Maala Bodol",
      description:
        "With smiles and joyful cheers from family, the bride and groom exchange fragrant floral garlands.",
      svg: "maala-bodol",
      number: "03",
    },
    {
      id: "sindoor",
      bengali: "সিঁদুর দান",
      eyebrow: "A lifelong promise",
      title: "Sindur Daan",
      description:
        "A sacred touch of vermilion marks the beginning of their shared life with love, grace, and devotion.",
      svg: "sindur-daan",
      number: "04",
    },
  ],
  celebrations: [
    {
      id: "bibaho",
      bengali: "শুভ বিবাহ",
      eyebrow: "The Wedding Ceremony",
      name: "Shubho Bibaho",
      date: "2027-02-22",
      note: "Saat Paak, Shubho Drishti, Maala Bodol & Sindur Daan",
    },
    {
      id: "bodhuboron",
      bengali: "বধূ বরণ",
      eyebrow: "The Wedding Reception",
      name: "Bodhu Boron",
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
