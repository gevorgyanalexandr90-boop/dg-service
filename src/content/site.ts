import type { PhotoKey } from "./images";

export const site = {
  name: "DG Service",
  url: "https://dg-service.example",
  description:
    "DG Service is a premium automotive service concept — maintenance, diagnostics and repair for luxury, performance and everyday vehicles, delivered with precision and clear communication.",
  announcement: {
    text: "Seasonal readiness checks — brakes, battery and tires in one visit.",
    linkLabel: "View services",
    href: "/services",
  },
  /** Placeholder contact details for this portfolio concept. */
  demoContact: {
    email: "hello@dg-service.example",
    location: "Workshop location — demo content",
    hours: [
      { days: "Mon – Fri", time: "08:00 – 19:00" },
      { days: "Saturday", time: "09:00 – 15:00" },
      { days: "Sunday", time: "Closed" },
    ],
  },
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Vehicles", href: "/vehicles" },
  { label: "About", href: "/about" },
] as const;

export type IconKey =
  | "gauge"
  | "clipboard"
  | "eye"
  | "timer"
  | "ruler"
  | "layers"
  | "message"
  | "handshake"
  | "cpu"
  | "lift"
  | "battery"
  | "thermometer"
  | "scan"
  | "wrench";

export const pillars: { title: string; body: string; icon: IconKey }[] = [
  {
    title: "Diagnosis before parts",
    body: "We find the cause first. Replacing components on a hunch costs you money and rarely fixes the real problem.",
    icon: "gauge",
  },
  {
    title: "Approval at every step",
    body: "Nothing beyond the agreed scope goes ahead without your say. Findings are explained, prioritized and priced up front.",
    icon: "clipboard",
  },
  {
    title: "Specification-led work",
    body: "Fluids, parts and torque values follow the manufacturer’s data for your exact vehicle — not a generic shelf standard.",
    icon: "ruler",
  },
  {
    title: "Documented, every time",
    body: "Each visit ends with a written summary: what we did, what we measured and what to plan for next.",
    icon: "layers",
  },
];

export const processSteps: { title: string; body: string; detail: string }[] = [
  {
    title: "Arrival & intake",
    body: "We listen first. Your description of the symptom, how you drive and what matters to you shapes the visit.",
    detail: "Vehicle check-in and walk-around",
  },
  {
    title: "Inspection & diagnosis",
    body: "Structured inspection and, where needed, scan-tool diagnosis with live data and testing.",
    detail: "Measured findings, recorded",
  },
  {
    title: "Clear estimate",
    body: "You receive findings in plain language with prioritized options and indicative costs.",
    detail: "Nothing proceeds without approval",
  },
  {
    title: "Precision work",
    body: "Approved work carried out to specification, with updates on longer jobs.",
    detail: "Manufacturer data and torque values",
  },
  {
    title: "Quality check & handover",
    body: "Road test, final inspection and a walk-through of what was done and what comes next.",
    detail: "Written summary for your records",
  },
];

/**
 * DEMO CONTENT — these testimonials are illustrative placeholders
 * written for this portfolio concept. They are not real customer reviews.
 */
export const demoTestimonials: { quote: string; name: string; vehicle: string }[] = [
  {
    quote:
      "The diagnosis was explained so clearly that I understood exactly why the repair mattered — and what could safely wait.",
    name: "Sample client A",
    vehicle: "Luxury sedan owner",
  },
  {
    quote:
      "I liked receiving measurements instead of guesses. The brake report showed exactly how much wear was left on each axle.",
    name: "Sample client B",
    vehicle: "SUV owner",
  },
  {
    quote:
      "They called before doing anything extra. No surprises at handover, and a written summary I could keep with the service book.",
    name: "Sample client C",
    vehicle: "Performance coupe owner",
  },
  {
    quote:
      "Felt like a premium experience without the pressure. The car came back clean, quiet and shifting smoothly again.",
    name: "Sample client D",
    vehicle: "Everyday hatchback owner",
  },
];

export const equipment: { name: string; body: string; icon: IconKey }[] = [
  {
    name: "Diagnostic scan platforms",
    body: "Multi-brand diagnostic tools for fault codes, live data, coding and adaptations.",
    icon: "cpu",
  },
  {
    name: "Two-post vehicle lifts",
    body: "Full under-car access for inspection, brake, suspension and exhaust work.",
    icon: "lift",
  },
  {
    name: "Battery & charging analyzers",
    body: "State-of-health testing for conventional, AGM and start-stop batteries.",
    icon: "battery",
  },
  {
    name: "A/C service station",
    body: "Refrigerant recovery, vacuum and precise recharge by weight.",
    icon: "thermometer",
  },
  {
    name: "Wheel balancing & tire equipment",
    body: "Careful fitting and balancing with protection for alloy wheels.",
    icon: "scan",
  },
  {
    name: "Calibrated torque tooling",
    body: "Fasteners tightened to the values the manufacturer specifies.",
    icon: "wrench",
  },
];

export const faqs: { question: string; answer: string }[] = [
  {
    question: "How long will my service take?",
    answer:
      "Each service page shows an indicative duration. Actual time depends on your vehicle, its condition and what the inspection finds — we confirm timing when the car is checked in and keep you updated if anything changes.",
  },
  {
    question: "Will you carry out work I haven’t approved?",
    answer:
      "No. Findings outside the agreed scope are explained and priced first. Work only goes ahead once you have approved it.",
  },
  {
    question: "Do you work on luxury and performance vehicles?",
    answer:
      "Yes. The workshop concept is built around luxury sedans, SUVs, sports and performance cars as well as everyday vehicles. See the Vehicles page for what we focus on with each category.",
  },
  {
    question: "What happens if a warning light comes on?",
    answer:
      "Book an engine or electrical diagnostic. We read stored codes, analyze live data and test the relevant components so the repair addresses the root cause.",
  },
  {
    question: "Will I receive a record of the work?",
    answer:
      "Every visit ends with a written summary covering the work carried out, measurements taken and recommendations for upcoming maintenance.",
  },
  {
    question: "Is this a real workshop?",
    answer:
      "DG Service is a frontend portfolio concept. Services, durations and testimonials are illustrative and demonstrate the design and user experience of a premium automotive brand.",
  },
];

export const values: { title: string; body: string }[] = [
  { title: "Precision", body: "Measured, not assumed. Every recommendation is backed by something we checked." },
  { title: "Transparency", body: "Clear findings, clear options, clear costs — before any work begins." },
  { title: "Respect", body: "For your time, your budget and the car you trust us with." },
  { title: "Craft", body: "Work done carefully, finished cleanly and checked before handover." },
];

export const aboutChapters: {
  kicker: string;
  title: string;
  body: string;
  image: PhotoKey;
}[] = [
  {
    kicker: "Commitment to quality",
    title: "Quality is a process, not a promise.",
    body: "We don’t ask you to take quality on trust. It shows up in the way work is planned, the data it follows, the checks it passes and the record it leaves behind. Every job is designed to end with a road test and a final inspection before the keys are handed back.",
    image: "redCaliper",
  },
  {
    kicker: "Workshop environment",
    title: "A workshop you’d be happy to walk into.",
    body: "Bright, ordered bays. Tools returned to their place. Clean protective covers on seats and wings. A calm environment is not decoration — it is how careful work happens consistently.",
    image: "workshopFloor",
  },
];
