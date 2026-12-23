export type Stat = {
  value: string;
  label: string;
};

export type Feature = {
  number: string;
  title: string;
  description: string;
  meta: string;
};

export const homeStats: Stat[] = [
  {
    value: "12+",
    label: "Direct-Trade Partner Farms",
  },
  {
    value: "48h",
    label: "Roast-to-Door Freshness",
  },
  {
    value: "3",
    label: "Neighborhood Cafés",
  },
  {
    value: "92+",
    label: "Average Cupping Score",
  },
];

export const homeFeatures: Feature[] = [
  {
    number: "01",
    title: "Direct Trade",
    description:
      "We work year-round with family-owned growers, paying above fair-trade minimums for seasonal microlots.",
    meta: "100% Traceable Origins",
  },
  {
    number: "02",
    title: "Small-Batch Roasting",
    description:
      "Every 15 kg batch is monitored by temperature, airflow, and aroma to preserve delicate floral and cocoa notes.",
    meta: "15 kg Cast-Iron Drum",
  },
  {
    number: "03",
    title: "Peak Freshness",
    description:
      "Beans are nitrogen-sealed within hours of cooling and stamped with their exact roast date before dispatch.",
    meta: "Roasted Every Tuesday",
  },
];

export type Origin = {
  name: string;
  region: string;
  image: string;
  roast: string;
  description: string;
  tags: string[];
  price: string;
  score: string;
};

export const origins: Origin[] = [
  {
    name: "Yirgacheffe Kochere",
    region: "ETHIOPIA · 2,050M",
    image: "/lot-ethiopia.jpg",
    roast: "Light Roast",
    description:
      "Washed heirloom lot with sparkling acidity and a delicate tea-like body.",
    tags: ["Jasmine", "Bergamot", "White Peach"],
    price: "$22",
    score: "93",
  },
  {
    name: "Huila El Mirador",
    region: "COLOMBIA · 1,780M",
    image: "/lot-colombia.jpg",
    roast: "Medium Roast",
    description:
      "Honey-processed Pink Bourbon balanced for both filter brewing and bright espresso.",
    tags: ["Caramel", "Red Apple", "Honey"],
    price: "$20",
    score: "92",
  },
  {
    name: "Antigua Santa Clara",
    region: "GUATEMALA · 1,620M",
    image: "/lot-guatemala.jpg",
    roast: "Espresso",
    description:
      "Volcanic-soil Bourbon offering syrupy sweetness, rich crema, and a smooth cocoa finish.",
    tags: ["Dark Cocoa", "Toasted Almond", "Orange Peel"],
    price: "$21",
    score: "91",
  },
];

export type Process = {
  number: string;
  eyebrow: string;
  title: string;
  description: string;
};

export const roastingSteps: Process[] = [
  {
    number: "01",
    eyebrow: "HARVEST & ARRIVAL",
    title: "Sourcing & Cupping",
    description:
      "Green samples are blind-cupped on our tasting table for sweetness, clean finish, and origin character before any lot is selected.",
  },
  {
    number: "02",
    eyebrow: "PRE-ROAST LAB",
    title: "Profile Calibration",
    description:
      "We measure bean moisture and density to calculate charge temperature and target development time down to the second.",
  },
  {
    number: "03",
    eyebrow: "10 – 12 MINUTES",
    title: "Drum Roasting",
    description:
      "Roasted in 15 kg cast-iron batches, carefully balancing Maillard caramelization with bright enzymatic clarity through first crack.",
  },
  {
    number: "04",
    eyebrow: "24 – 72 HOURS",
    title: "Cooling & Resting",
    description:
      "Beans drop into a perforated tray for rapid air cooling, degas gently, and are sealed fresh with a roast-date stamp.",
  },
];

export const roastingStats: Stat[] = [
  {
    value: "205°C",
    label: "Average Charge Temp",
  },
  {
    value: "11m",
    label: "Mean Roast Duration",
  },
  {
    value: "15kg",
    label: "Drum Batch Capacity",
  },
  {
    value: "100%",
    label: "Cupped Before Shipping",
  },
];

export type Cafe = {
  area: string;
  name: string;
  address: string;
  hours: string;
  tags: string[];
};

export const cafes: Cafe[] = [
  {
    area: "DOWNTOWN",
    name: "Flagship Espresso Bar",
    address: "248 Mercer Street\nPortland, OR 97205",
    hours: "Daily: 7:00 AM – 6:00 PM",
    tags: ["Pour-Over Bar", "Bakery", "Wi-Fi"],
  },
  {
    area: "ARTS DISTRICT",
    name: "Courtyard Coffee House",
    address: "914 Alder Avenue\nPortland, OR 97209",
    hours: "Mon–Sun: 7:30 AM – 5:30 PM",
    tags: ["Outdoor Patio", "Whole Beans", "Matcha"],
  },
  {
    area: "RIVERSIDE",
    name: "Roastery & Tasting Room",
    address: "1205 Harbor Way\nPortland, OR 97214",
    hours: "Wed–Sun: 8:00 AM – 4:00 PM",
    tags: ["Roast Tours", "Cupping Lab", "Patio"],
  },
];

export const cafeFeatures: Feature[] = [
  {
    number: "01",
    title: "House Espresso",
    description:
      "Double-shot Antigua pulled at 1:2 ratio with velvety crema, dark chocolate sweetness, and toasted almond finish.",
    meta: "$4.50",
  },
  {
    number: "02",
    title: "Seasonal Pour-Over",
    description:
      "Hand-poured V60 featuring our rotating single-origin micro-lot, served in a glass carafe to enjoy as it cools.",
    meta: "$6.50",
  },
  {
    number: "03",
    title: "Cardamom Cold Brew",
    description:
      "16-hour slow-steeped Huila coffee lightly infused with crushed green cardamom and topped with oat cream.",
    meta: "$5.75",
  },
];
