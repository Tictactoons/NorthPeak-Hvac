export interface PricingPlan {
  name: string;
  description: string;
  monthly: number;
  annual: number;
  features: string[];
}

export const pricingPlans: PricingPlan[] = [
  {
    name: "Residential HVAC",
    description: "Reliable HVAC care for your home.",
    monthly: 149,
    annual: 1490,
    features: [
      "Complete HVAC inspection",
      "Filter replacement",
      "System performance check",
      "Priority scheduling",
    ],
  },
  {
    name: "Commercial HVAC",
    description: "Professional HVAC solutions for your business.",
    monthly: 299,
    annual: 2990,
    features: [
      "Commercial HVAC inspection",
      "Preventive maintenance",
      "System performance monitoring",
      "Priority service",
    ],
  },
  {
    name: "Service & Maintenance",
    description:
      "Keep your HVAC system running efficiently year-round.",
    monthly: 99,
    annual: 990,
    features: [
      "Routine system maintenance",
      "Filter replacement",
      "Safety inspection",
      "Repair recommendations",
    ],
  },
];