/**
 * Central photography registry.
 * All images are free to use under the Unsplash License (https://unsplash.com/license).
 * Credits are rendered on the About page and in image captions.
 */

export type Photo = {
  src: string;
  alt: string;
  credit: string;
  /** Unsplash photo page, used for attribution links. */
  page: string;
};

const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=2400`;

export const photos = {
  heroTaillights: {
    src: unsplash("photo-1768396055034-fa546d0ace8a"),
    alt: "Rear light signature of a performance car glowing red in the dark",
    credit: "luca romano",
    page: "https://unsplash.com/photos/Hf3DDEXNdxY",
  },
  suvGarage: {
    src: unsplash("photo-1598248691267-4a62dfdfd8a8"),
    alt: "Black SUV parked under low workshop lighting",
    credit: "Erik Mclean",
    page: "https://unsplash.com/photos/zL3Y4IejQR0",
  },
  workshopFloor: {
    src: unsplash("photo-1727893119356-1702fe921cf9"),
    alt: "Technicians working on several cars inside a spacious repair workshop",
    credit: "Mehmet Talha Onuk",
    page: "https://unsplash.com/photos/8t6tk7LYLrE",
  },
  mechanicEngine: {
    src: unsplash("photo-1771340012319-0b4fca008b54"),
    alt: "Technician working on an engine bay in a workshop",
    credit: "Dextar Studio",
    page: "https://unsplash.com/photos/XP8o9_Arwqg",
  },
  oilChange: {
    src: unsplash("photo-1643700973089-baa86a1ab9ee"),
    alt: "Gloved technician carrying out an oil change",
    credit: "Jimmy Nilsson Masth",
    page: "https://unsplash.com/photos/jL9zfzTVSwY",
  },
  engineBayAmg: {
    src: unsplash("photo-1585225207578-919849288a18"),
    alt: "Black and silver engine bay of a classic performance sedan",
    credit: "Stefano Zanin",
    page: "https://unsplash.com/photos/4Pt739lme7E",
  },
  engineCloseup: {
    src: unsplash("photo-1533312296582-ec9919ee0ef3"),
    alt: "Close-up of a performance engine and intake components",
    credit: "Jonathan Gallegos",
    page: "https://unsplash.com/photos/20F9ht9RY9s",
  },
  redCaliper: {
    src: unsplash("photo-1778087432647-b84c500cc302"),
    alt: "Alloy wheel with a red brake caliper behind the spokes",
    credit: "Osmany M Leyva Aldana",
    page: "https://unsplash.com/photos/evobURW3hE4",
  },
  bmwWheel: {
    src: unsplash("photo-1767274353823-c6266f765e29"),
    alt: "Black wheel and red brake caliper on a performance sedan",
    credit: "CARTIST SARVAM",
    page: "https://unsplash.com/photos/5r7qgI2FHWs",
  },
  tireCare: {
    src: unsplash("photo-1708805282683-50a060eba80f"),
    alt: "Gloved hand cleaning a car tire and wheel with a brush",
    credit: "Zac Nielson",
    page: "https://unsplash.com/photos/8k_T1EwTySs",
  },
  cabinInterior: {
    src: unsplash("photo-1471174617910-3e9c04f58ff5"),
    alt: "Minimal dark dashboard and steering wheel of a luxury car",
    credit: "Oliur",
    page: "https://unsplash.com/photos/ovrOPhu8vSw",
  },
  underglowNight: {
    src: unsplash("photo-1765448857057-2aaccd430d2f"),
    alt: "White sports car lit by blue light at night",
    credit: "Flavio Mori",
    page: "https://unsplash.com/photos/Mo256-xGBHU",
  },
  luxuryRow: {
    src: unsplash("photo-1679611890962-8eb796b6ff4e"),
    alt: "A row of polished luxury sedans lined up side by side",
    credit: "Koons Automotive",
    page: "https://unsplash.com/photos/Rpt1lvCiXvA",
  },
  greyCoupe: {
    src: unsplash("photo-1618480483701-c31ac5590db4"),
    alt: "Grey luxury coupe parked beside a modern building",
    credit: "Caspar Rae",
    page: "https://unsplash.com/photos/M09yaKs0z1I",
  },
  suvNight: {
    src: unsplash("photo-1629377856766-72c3bb4c86c6"),
    alt: "Dark performance SUV on a city street at night",
    credit: "Stefan Briggs",
    page: "https://unsplash.com/photos/amU9vLxBj9U",
  },
  sportsNight: {
    src: unsplash("photo-1639991034855-f46ab24294bd"),
    alt: "White sports coupe photographed at night",
    credit: "Ye Massa",
    page: "https://unsplash.com/photos/vsv0NAUNe_U",
  },
  redHood: {
    src: unsplash("photo-1708805282785-77092a1628d3"),
    alt: "Close-up of the hood of a red performance car",
    credit: "Zac Nielson",
    page: "https://unsplash.com/photos/OPt-m0VBR50",
  },
  jdmNight: {
    src: unsplash("photo-1709441379495-2e193a3880ca"),
    alt: "Two yellow performance cars parked at night",
    credit: "Joshua Wilson",
    page: "https://unsplash.com/photos/p30-rE8JwKg",
  },
  everydaySuv: {
    src: unsplash("photo-1510562147324-640c42365732"),
    alt: "Black compact SUV parked in an urban setting",
    credit: "Denny Ryanto",
    page: "https://unsplash.com/photos/uoSwzIghMn8",
  },
  hatchGarage: {
    src: unsplash("photo-1760688964699-756df18ed485"),
    alt: "Dark hatchback parked inside a garage",
    credit: "Luke Miller",
    page: "https://unsplash.com/photos/Pw2NiCIkG_I",
  },
  cityNight: {
    src: unsplash("photo-1615049977061-3297aa104b1e"),
    alt: "Black car driving on a city road at night",
    credit: "Alex brody",
    page: "https://unsplash.com/photos/-heeI_KIfm0",
  },
} as const satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

/** Unique photographers, for the credits list. */
export const photoCredits: Photo[] = Array.from(
  new Map<string, Photo>(Object.values(photos).map((photo): [string, Photo] => [photo.credit, photo])).values(),
);
