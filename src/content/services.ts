import type { PhotoKey } from "./images";

export type ServiceCategoryId = "maintenance" | "diagnostics" | "chassis" | "repair";

export type ServiceIconName =
  | "wrench"
  | "scan"
  | "droplets"
  | "disc"
  | "waves"
  | "zap"
  | "cog"
  | "settings"
  | "snowflake"
  | "circle";

export type Service = {
  slug: string;
  code: string;
  name: string;
  category: ServiceCategoryId;
  icon: ServiceIconName;
  image: PhotoKey;
  /** One line used in lists and cards. */
  tagline: string;
  /** Short catalog description. */
  description: string;
  /** Longer introduction on the detail page. */
  intro: string;
  /** Indicative only — shown with a disclaimer. */
  duration: string;
  benefits: string[];
  includes: string[];
  reasons: string[];
  related: string[];
};

export const serviceCategories: { id: ServiceCategoryId; label: string; blurb: string }[] = [
  { id: "maintenance", label: "Maintenance", blurb: "Scheduled care that keeps a car predictable." },
  { id: "diagnostics", label: "Diagnostics", blurb: "Finding the cause before replacing parts." },
  { id: "chassis", label: "Brakes & chassis", blurb: "Everything between you and the road." },
  { id: "repair", label: "Repair & climate", blurb: "Focused repair work and cabin comfort." },
];

export const services: Service[] = [
  {
    slug: "general-maintenance",
    code: "01",
    name: "General vehicle maintenance",
    category: "maintenance",
    icon: "wrench",
    image: "workshopFloor",
    tagline: "A structured, multi-point service built around your car’s schedule.",
    description:
      "A complete maintenance visit that follows the manufacturer’s interval logic: fluids, filters, wear items and a documented multi-point inspection.",
    intro:
      "Maintenance is where reliability is decided. Our general service follows your vehicle’s own interval logic rather than a one-size checklist, combining fluid and filter work with a structured inspection of the systems that wear quietly — so you leave with a clear picture of what was done, what is fine, and what to plan for next.",
    duration: "2–3 hours",
    benefits: [
      "Fewer surprises between visits",
      "Service history that stays complete and readable",
      "Wear items flagged early, while they are still inexpensive",
      "A written summary of findings and priorities",
    ],
    includes: [
      "Engine oil and filter replacement to specification",
      "Air and cabin filter check, replaced when due",
      "Fluid levels and condition: coolant, brake, washer, power steering",
      "Brake pad and disc visual inspection",
      "Tire condition, tread depth and pressures",
      "Lights, wipers, battery and charging check",
      "Underbody, exhaust and leak inspection",
      "Service indicator reset and documented report",
    ],
    reasons: [
      "The service reminder is showing on the dashboard",
      "It has been a year or a long distance since the last visit",
      "You are preparing for a long trip",
      "You have just bought a used car with an unclear history",
    ],
    related: ["oil-filter-replacement", "brake-system-inspection", "tire-wheel-services"],
  },
  {
    slug: "engine-diagnostics",
    code: "02",
    name: "Engine diagnostics",
    category: "diagnostics",
    icon: "scan",
    image: "engineBayAmg",
    tagline: "Fault codes are the start of the conversation, not the answer.",
    description:
      "Computer-aided diagnosis combined with live data, testing and road assessment to find the root cause of warning lights and running issues.",
    intro:
      "A warning light tells you something is wrong — not what, and not why. Our diagnostic process pairs scan-tool readings with live sensor data, targeted component tests and a road assessment, so the repair is aimed at the cause rather than the symptom. You receive a plain-language explanation before any work goes ahead.",
    duration: "1–2 hours",
    benefits: [
      "Root cause identified before parts are replaced",
      "Clear explanation of findings in plain language",
      "Prioritized repair options with indicative costs",
      "Avoids repeat visits for the same fault",
    ],
    includes: [
      "Full system scan and stored fault code review",
      "Live data analysis: fuelling, ignition, sensors",
      "Targeted component and circuit testing",
      "Road assessment to reproduce the symptom",
      "Check for known issues relevant to the model",
      "Written diagnostic summary with recommended next steps",
    ],
    reasons: [
      "Engine management or check-engine light is on",
      "Loss of power, hesitation or rough idle",
      "Increased fuel consumption without explanation",
      "Unusual noises, smells or vibration from the engine",
    ],
    related: ["engine-repair", "electrical-diagnostics", "general-maintenance"],
  },
  {
    slug: "oil-filter-replacement",
    code: "03",
    name: "Oil and filter replacement",
    category: "maintenance",
    icon: "droplets",
    image: "oilChange",
    tagline: "The right oil, the right quantity, the right filter.",
    description:
      "Engine oil and filter replacement using the grade and specification your engine requires, with a quick health check while the car is on the lift.",
    intro:
      "Modern engines are built to tight tolerances and specific oil approvals. We match the oil to your manufacturer’s specification, fit a quality filter and fill to the correct level — then use the time on the lift to look over the parts that are easiest to inspect from underneath.",
    duration: "45–60 minutes",
    benefits: [
      "Protects internal components from wear",
      "Supports efficient running and fuel economy",
      "Quick turnaround that fits around your day",
      "Under-car inspection included while on the lift",
    ],
    includes: [
      "Drain and dispose of old oil responsibly",
      "Oil filter replacement and sump plug washer where required",
      "Refill with specification-approved engine oil",
      "Level check after run-up",
      "Under-car visual inspection for leaks and damage",
      "Service indicator reset",
    ],
    reasons: [
      "Oil change interval reached by time or distance",
      "Oil level or pressure warning displayed",
      "Oil looks dark or smells burnt on the dipstick",
      "Before or after a long journey or track day",
    ],
    related: ["general-maintenance", "engine-diagnostics", "transmission-maintenance"],
  },
  {
    slug: "brake-system-inspection",
    code: "04",
    name: "Brake system inspection",
    category: "chassis",
    icon: "disc",
    image: "redCaliper",
    tagline: "Measured, not guessed — every component that stops the car.",
    description:
      "A detailed inspection of pads, discs, calipers, lines and fluid, with measurements recorded and clear recommendations.",
    intro:
      "Braking performance fades gradually, which makes it easy to miss. We remove wheels where needed, measure pad and disc wear, check calipers and slide pins, inspect lines and hoses, and test brake fluid condition — giving you measured facts instead of a vague “they’ll need doing soon.”",
    duration: "45–90 minutes",
    benefits: [
      "Consistent, confident stopping performance",
      "Wear measured and recorded for future comparison",
      "Issues caught before they damage other parts",
      "Clear advice on what is urgent and what can wait",
    ],
    includes: [
      "Pad thickness and disc measurement on all axles",
      "Caliper, slide pin and piston condition check",
      "Brake line and hose inspection",
      "Brake fluid moisture test",
      "Handbrake / electronic parking brake function check",
      "Road test and written findings",
    ],
    reasons: [
      "Squealing, grinding or scraping when braking",
      "Pedal feels soft, long or vibrates",
      "Car pulls to one side under braking",
      "Brake warning light on the dashboard",
    ],
    related: ["suspension-maintenance", "tire-wheel-services", "general-maintenance"],
  },
  {
    slug: "suspension-maintenance",
    code: "05",
    name: "Suspension maintenance",
    category: "chassis",
    icon: "waves",
    image: "bmwWheel",
    tagline: "Composure, comfort and tire life start underneath.",
    description:
      "Inspection and maintenance of dampers, springs, bushes, joints and linkages to restore ride quality and precise handling.",
    intro:
      "Worn suspension rarely fails suddenly — it slowly takes away comfort, stability and tire life. We inspect the full system on the lift, check for play and leaks, and recommend only the parts that are genuinely worn, with alignment advice where the geometry has been affected.",
    duration: "1–3 hours",
    benefits: [
      "Restored ride comfort and body control",
      "More predictable handling and steering feel",
      "Even tire wear and longer tire life",
      "Reduced stress on related components",
    ],
    includes: [
      "Damper and spring inspection for leaks and damage",
      "Bush, ball joint and track rod end play check",
      "Anti-roll bar link and mount inspection",
      "Steering rack and boot condition check",
      "Ride height and visual geometry assessment",
      "Replacement of worn components on approval",
    ],
    reasons: [
      "Knocking or clunking over bumps",
      "Car feels floaty, wallows or leans more than before",
      "Uneven or rapid tire wear",
      "Steering wanders or does not self-center",
    ],
    related: ["tire-wheel-services", "brake-system-inspection", "general-maintenance"],
  },
  {
    slug: "electrical-diagnostics",
    code: "06",
    name: "Electrical diagnostics",
    category: "diagnostics",
    icon: "zap",
    image: "underglowNight",
    tagline: "Tracing faults through modules, wiring and power supply.",
    description:
      "Systematic testing of batteries, charging, wiring and control modules to resolve intermittent and persistent electrical faults.",
    intro:
      "Electrical faults are often intermittent and frustrating. We work methodically from power supply outwards — battery and charging first, then wiring, connectors and control modules — using measurement rather than guesswork to isolate the fault and explain it clearly.",
    duration: "1–3 hours",
    benefits: [
      "Methodical fault-finding for intermittent issues",
      "Battery and charging health confirmed",
      "Repairs targeted at the actual failed component",
      "Reduced risk of repeat breakdowns",
    ],
    includes: [
      "Battery state-of-health and load test",
      "Alternator and charging system output check",
      "Parasitic drain testing",
      "Module communication and fault code review",
      "Wiring, connector and earth point inspection",
      "Lighting and accessory function check",
    ],
    reasons: [
      "Battery repeatedly goes flat",
      "Warning lights that come and go",
      "Windows, locks or infotainment behave erratically",
      "Slow cranking or difficult starting",
    ],
    related: ["engine-diagnostics", "air-conditioning-service", "general-maintenance"],
  },
  {
    slug: "engine-repair",
    code: "07",
    name: "Engine repair",
    category: "repair",
    icon: "cog",
    image: "mechanicEngine",
    tagline: "Diagnosis-led repair, scoped and approved before we begin.",
    description:
      "Mechanical engine repairs from gaskets and seals to timing components, planned from a clear diagnosis and agreed scope.",
    intro:
      "Engine work deserves a plan. Every repair starts from a confirmed diagnosis, a written scope and your approval. We keep you updated as the job progresses, and if anything unexpected is found once components are exposed, we stop and talk it through before going further.",
    duration: "Scoped after diagnosis",
    benefits: [
      "Work scoped and approved before it starts",
      "Progress updates during longer jobs",
      "Parts selected to the required specification",
      "Post-repair testing before handover",
    ],
    includes: [
      "Pre-repair diagnostic confirmation",
      "Written scope of work and indicative estimate",
      "Gasket, seal and leak repairs",
      "Timing belt or chain component replacement",
      "Cooling system and ignition component repairs",
      "Road test and final inspection",
    ],
    reasons: [
      "Oil or coolant leaks",
      "Overheating or coolant loss",
      "Timing component replacement interval reached",
      "Diagnosed mechanical fault affecting running",
    ],
    related: ["engine-diagnostics", "oil-filter-replacement", "transmission-maintenance"],
  },
  {
    slug: "transmission-maintenance",
    code: "08",
    name: "Transmission maintenance",
    category: "maintenance",
    icon: "settings",
    image: "engineCloseup",
    tagline: "Smooth, decisive shifts — manual, automatic or dual-clutch.",
    description:
      "Fluid service, inspection and adaptation checks for manual, automatic and dual-clutch transmissions.",
    intro:
      "Transmission fluid works hard and is often overlooked. We service the fluid according to your gearbox type, inspect for leaks and mount wear, and check software adaptations where the transmission supports it — keeping shifts smooth and protecting one of the most expensive assemblies in the car.",
    duration: "1.5–3 hours",
    benefits: [
      "Smoother, more consistent gear changes",
      "Protects clutches, gears and valve body",
      "Early warning of developing faults",
      "Correct fluid specification for your gearbox",
    ],
    includes: [
      "Transmission fluid condition check",
      "Fluid and filter service where applicable",
      "Leak, mount and linkage inspection",
      "Fault code and adaptation check (supported units)",
      "Clutch operation assessment on manual gearboxes",
      "Road test focused on shift quality",
    ],
    reasons: [
      "Harsh, delayed or slipping gear changes",
      "Transmission fluid service interval reached",
      "Shudder when pulling away",
      "Gearbox warning message displayed",
    ],
    related: ["engine-repair", "general-maintenance", "engine-diagnostics"],
  },
  {
    slug: "air-conditioning-service",
    code: "09",
    name: "Air conditioning service",
    category: "repair",
    icon: "snowflake",
    image: "cabinInterior",
    tagline: "Clear glass in winter, a cool cabin in summer.",
    description:
      "Air conditioning performance check, refrigerant service and cabin air quality care for a comfortable, clear-sighted drive.",
    intro:
      "Air conditioning is about more than comfort — it is what clears a misted windscreen quickly. Our service measures system performance, recovers and recharges refrigerant to the correct quantity, checks for leaks and refreshes cabin air quality so the system works the way it should all year round.",
    duration: "1–1.5 hours",
    benefits: [
      "Faster demisting and a clearer view",
      "Consistent cooling performance",
      "Fresher cabin air",
      "Leaks identified before components are damaged",
    ],
    includes: [
      "System performance and vent temperature test",
      "Refrigerant recovery, vacuum and recharge",
      "Leak check",
      "Compressor and condenser inspection",
      "Cabin filter check and replacement when due",
      "Odour treatment on request",
    ],
    reasons: [
      "Air is not as cold as it used to be",
      "Windows take a long time to demist",
      "Musty smell from the vents",
      "Unusual noise when the A/C is switched on",
    ],
    related: ["electrical-diagnostics", "general-maintenance", "engine-repair"],
  },
  {
    slug: "tire-wheel-services",
    code: "10",
    name: "Tire and wheel services",
    category: "chassis",
    icon: "circle",
    image: "tireCare",
    tagline: "The only part of the car that actually touches the road.",
    description:
      "Tire fitting, balancing, rotation, pressure and condition checks, with wheel care handled as carefully as the tires themselves.",
    intro:
      "Tires decide how well everything else works — braking, handling and comfort included. We fit, balance and rotate with care for your wheels, check condition and pressures, and give straightforward advice on when replacement or alignment is worth considering.",
    duration: "30–90 minutes",
    benefits: [
      "Better grip and shorter stopping distances",
      "Smoother ride with correctly balanced wheels",
      "Even wear and longer tire life",
      "Careful handling of alloy wheels",
    ],
    includes: [
      "Tire condition, tread depth and age check",
      "Fitting and balancing",
      "Rotation to even out wear",
      "Pressure set to specification, TPMS check",
      "Wheel and valve inspection",
      "Alignment advice where wear patterns suggest it",
    ],
    reasons: [
      "Tread depth approaching the legal minimum",
      "Vibration through the steering at speed",
      "Uneven tire wear",
      "Seasonal tire changeover",
    ],
    related: ["suspension-maintenance", "brake-system-inspection", "general-maintenance"],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getRelatedServices(service: Service): Service[] {
  return service.related
    .map((slug) => getService(slug))
    .filter((s): s is Service => Boolean(s));
}

export function getCategoryLabel(id: ServiceCategoryId): string {
  return serviceCategories.find((c) => c.id === id)?.label ?? id;
}
