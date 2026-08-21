import {
  Snowflake,
  Flame,
  Wrench,
  PipetteIcon,
  BrushCleaning,
  PhoneCallIcon,
} from "lucide-react";

export interface Service {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  image: string;
}

export const services: Service[] = [
  {
    title: "Air Conditioning",
    description:
      "Installation, repairs, and maintenance to keep your home cool year-round.",
    icon: Snowflake,
    image: "/images/air-conditioning.jpg",
  },
  {
    title: "Heating Systems",
    description:
      "Reliable furnace and heating solutions for homes and businesses.",
    icon: Flame,
    image: "/images/air-conditioning.jpg",
  },
  {
    title: "HVAC Repairs",
    description:
      "Fast diagnostics and expert repairs for all major HVAC brands.",
    icon: Wrench,
    image: "/images/air-conditioning.jpg",
  },
  {
    title: "Plumbing Installation",
    description:
      "Expert plumbing installation services for residential and commercial properties.",
    icon: PipetteIcon,
    image: "/images/air-conditioning.jpg",
  },
  {
    title: "Drain Cleaning",
    description:
      "Expert drain cleaning services to keep your plumbing flowing smoothly.",
    icon: BrushCleaning,
    image: "/images/air-conditioning.jpg",
  },
  {
    title: "Consultation & Maintenance",
    description:
      "Comprehensive HVAC system evaluations and routine maintenance services.",
    icon: PhoneCallIcon,
    image: "/images/air-conditioning.jpg",
  },
];