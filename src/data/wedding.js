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
  gallery: [
    { id: "alpana", label: "A canvas of celebration", tone: "red" },
    { id: "shola", label: "Made for a day to remember", tone: "ivory" },
    { id: "botanical", label: "A little world of our own", tone: "sage" },
    { id: "evening", label: "An evening in bloom", tone: "gold" },
  ],
  content: {
    invitation: "We joyfully invite you to celebrate the wedding of",
    closing: "Your presence will make our celebration complete.",
  },
  traditions: [
    {
      id: "holud",
      eyebrow: "A gathering before the vows",
      title: "Gaye Holud",
      description:
        "A joyful celebration where turmeric, flowers and warm wishes bring family and friends together before the wedding day.",
      motif: "leaf",
      number: "01",
    },
    {
      id: "drishti",
      eyebrow: "The first look",
      title: "Subho Drishti",
      description:
        "At the wedding ceremony, the bride and groom share an auspicious first gaze, often after the bride is carried in for Saat Paak.",
      motif: "conch",
      number: "02",
    },
    {
      id: "mala",
      eyebrow: "A promise made together",
      title: "Mala Bodol",
      description:
        "The couple exchange flower garlands, a tender and celebratory moment in the Bengali wedding ceremony.",
      motif: "lotus",
      number: "03",
    },
    {
      id: "sindoor",
      eyebrow: "A new beginning",
      title: "Sindoor Daan",
      description:
        "A meaningful wedding ritual that marks the beginning of a new chapter in the couple’s life together.",
      motif: "topor",
      number: "04",
    },
  ],
  design: {
    maroon: "#48060D",
    maroonDark: "#2A0308",
    maroonLight: "#68121C",
    gold: "#D5A63F",
    goldLight: "#F0D17A",
    goldDark: "#98702B",
    cream: "#F5E9D1",
    red: "#A9272D",
    green: "#526A32",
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
