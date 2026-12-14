import type { PhotoKey } from "./images";

export type VehicleCategory = {
  id: string;
  index: string;
  name: string;
  headline: string;
  description: string;
  image: PhotoKey;
  detailImage: PhotoKey;
  focus: string[];
  services: string[];
};

export const vehicleCategories: VehicleCategory[] = [
  {
    id: "luxury-sedans",
    index: "01",
    name: "Luxury sedans",
    headline: "Quiet refinement, kept that way.",
    description:
      "Executive sedans hide complex systems behind a calm cabin. We pay attention to the details that protect that calm — electronics, air suspension, comfort systems and the small noises owners notice first.",
    image: "luxuryRow",
    detailImage: "cabinInterior",
    focus: [
      "Electrical and module diagnostics",
      "Air suspension and ride control checks",
      "Climate and cabin comfort systems",
      "Interval servicing to manufacturer data",
    ],
    services: ["electrical-diagnostics", "air-conditioning-service", "general-maintenance"],
  },
  {
    id: "suvs",
    index: "02",
    name: "SUVs",
    headline: "Weight, height and all-wheel drive — handled properly.",
    description:
      "SUVs ask more of brakes, tires and drivetrains. Our checks focus on the components that carry extra mass and torque: braking systems, suspension joints, transfer cases and differentials.",
    image: "suvNight",
    detailImage: "suvGarage",
    focus: [
      "Brake wear measured on every axle",
      "Suspension joints and bushes under load",
      "Drivetrain and transmission fluid care",
      "Tire wear patterns and rotation",
    ],
    services: ["brake-system-inspection", "suspension-maintenance", "transmission-maintenance"],
  },
  {
    id: "sports-cars",
    index: "03",
    name: "Sports cars",
    headline: "Precision for cars built around the driver.",
    description:
      "Low, light and responsive. Sports cars reward careful setup — correct fluids, healthy brakes, balanced wheels and suspension that does exactly what it was designed to do.",
    image: "sportsNight",
    detailImage: "redCaliper",
    focus: [
      "High-performance brake inspection",
      "Wheel and tire care for low-profile setups",
      "Specification-matched oils and fluids",
      "Steering and suspension precision",
    ],
    services: ["brake-system-inspection", "tire-wheel-services", "oil-filter-replacement"],
  },
  {
    id: "performance",
    index: "04",
    name: "Performance vehicles",
    headline: "When the engine is the point.",
    description:
      "Forced induction, high-output engines and fast-shifting gearboxes run hot and hard. Diagnostics, cooling, ignition and transmission health are where we focus to keep performance consistent.",
    image: "jdmNight",
    detailImage: "redHood",
    focus: [
      "Live-data engine diagnostics",
      "Cooling and ignition system health",
      "Dual-clutch and automatic transmission care",
      "Pre- and post-track-day checks",
    ],
    services: ["engine-diagnostics", "engine-repair", "transmission-maintenance"],
  },
  {
    id: "everyday",
    index: "05",
    name: "Everyday vehicles",
    headline: "The car you rely on deserves the same care.",
    description:
      "Daily drivers cover the most distance and get the least attention. The same structured process applies: honest inspection, clear priorities and maintenance that keeps running costs predictable.",
    image: "everydaySuv",
    detailImage: "hatchGarage",
    focus: [
      "Scheduled maintenance and oil service",
      "Battery and charging reliability",
      "Brake and tire safety checks",
      "Clear priorities for running costs",
    ],
    services: ["general-maintenance", "oil-filter-replacement", "tire-wheel-services"],
  },
];
