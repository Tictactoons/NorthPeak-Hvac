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
  slug: string;
  details: string;
  features: string[];
}

export const services: Service[] = [
  {
    title: "Air Conditioning",
    description:
      "Installation, repairs, and maintenance to keep your home cool year-round.",
    details:
      "A reliable air conditioning system does more than keep your home cool. It helps maintain a comfortable indoor environment, improves air circulation, and can make your home more energy efficient when properly installed and maintained. At NorthPeak Heating & Air, we provide complete air conditioning solutions for homeowners and businesses, from new system installations to repairs and ongoing maintenance.\n\nWhether you are replacing an aging air conditioner, installing a cooling system in a new property, or dealing with a system that is no longer performing as it should, our team can help identify the right solution for your space. We assess your cooling needs, consider the size and layout of your property, and recommend equipment and solutions designed for dependable performance.\n\nRegular maintenance is also an important part of keeping an air conditioning system operating efficiently. Over time, filters become dirty, components can wear down, and airflow can become restricted. Routine inspections and maintenance can help identify these issues early, improve system performance, and reduce the likelihood of unexpected breakdowns.\n\nFrom everyday cooling problems to complete system replacements, NorthPeak is committed to providing straightforward service and quality workmanship. Our goal is to make the entire process easier, from the initial assessment through installation, repair, and ongoing care.",
    features: [
      "Central air conditioning installation",
      "Air conditioner replacement and upgrades",
      "AC diagnostics and troubleshooting",
      "Cooling system repairs",
      "Refrigerant system inspection",
      "Airflow and performance checks",
      "Thermostat inspection and replacement",
      "Seasonal air conditioning maintenance",
      "Filter and component inspection",
      "Energy efficiency evaluations",
    ],
    icon: Snowflake,
    image: "/images/air-conditioning.jpg",
    slug: "air-conditioning",
  },

  {
    title: "Heating Systems",
    description:
      "Reliable furnace and heating solutions for homes and businesses.",
    details:
      "A dependable heating system is essential for maintaining a comfortable indoor environment when temperatures drop. At NorthPeak Heating & Air, we provide heating solutions designed to deliver consistent performance while helping homeowners and businesses get the most from their heating equipment. Whether you need a new system installed, an existing furnace repaired, or regular maintenance, our team can help.\n\nChoosing the right heating system depends on several factors, including the size of the property, existing ductwork, energy requirements, and the condition of the current system. Our approach begins with understanding your property and your heating needs before recommending a practical solution. For replacement projects, we focus on finding equipment that provides reliable heat without creating unnecessary operating costs.\n\nHeating systems can also develop problems gradually. Unusual noises, inconsistent temperatures, weak airflow, frequent cycling, or rising energy consumption can all indicate that a system needs professional attention. Our technicians can inspect the system, identify the source of the problem, and recommend the appropriate repair or replacement option.\n\nRoutine maintenance can help extend the life of heating equipment and reduce the likelihood of unexpected failures. A properly maintained system can operate more efficiently and provide more consistent comfort throughout the season. NorthPeak provides ongoing heating maintenance and inspections to help keep your system ready when you need it most.",
    features: [
      "Furnace installation",
      "Heating system replacement",
      "Furnace diagnostics and repairs",
      "Heating performance inspections",
      "Thermostat installation and servicing",
      "Airflow and ductwork checks",
      "Heating system maintenance",
      "Safety and operational inspections",
      "Efficiency assessments",
      "Seasonal heating preparation",
    ],
    icon: Flame,
    image: "/images/air-conditioning.jpg",
    slug: "heating-systems",
  },

  {
    title: "HVAC Repairs",
    description:
      "Fast diagnostics and expert repairs for all major HVAC brands.",
    details:
      "HVAC problems can quickly affect the comfort of your home or workplace. A system that is not cooling properly, producing unusual sounds, cycling repeatedly, or failing to turn on may have an underlying issue that requires professional attention. NorthPeak Heating & Air provides HVAC repair and diagnostic services designed to identify problems and restore your system to dependable operation.\n\nOur repair process starts with a careful assessment of the equipment. Instead of simply treating the most obvious symptom, we look for the underlying cause of the problem. This may involve checking electrical components, thermostats, airflow, filters, motors, system controls, and other parts that can affect HVAC performance.\n\nNot every HVAC problem requires a complete system replacement. In many cases, a targeted repair can restore performance and extend the useful life of the equipment. When a repair is no longer practical or when an older system is becoming increasingly unreliable, we can also help you understand your replacement options.\n\nPrompt attention to HVAC problems can prevent small issues from becoming larger and more expensive failures. Whether your system has stopped working completely or simply isn't performing the way it used to, NorthPeak provides professional diagnostics and repair solutions focused on getting your comfort system back on track.",
    features: [
      "HVAC system diagnostics",
      "Air conditioning repairs",
      "Furnace and heating repairs",
      "Thermostat troubleshooting",
      "Electrical component inspection",
      "Motor and fan repairs",
      "Airflow troubleshooting",
      "System performance testing",
      "Emergency HVAC troubleshooting",
      "Repair recommendations and system assessments",
    ],
    icon: Wrench,
    image: "/images/air-conditioning.jpg",
    slug: "hvac-repairs",
  },

  {
    title: "Plumbing Installation",
    description:
      "Expert plumbing installation services for residential and commercial properties.",
    details:
      "A properly installed plumbing system provides the foundation for reliable water supply, drainage, and everyday convenience. At NorthPeak Heating & Air, we provide plumbing installation services for residential and commercial properties, helping customers with new installations, renovations, replacements, and plumbing upgrades.\n\nPlumbing installation requires careful planning and attention to detail. From water supply lines and fixtures to drainage connections and other plumbing components, every part of the system needs to work together properly. Our team focuses on practical installations designed around the needs of the property while maintaining reliable water flow and drainage.\n\nFor renovation and remodeling projects, plumbing requirements can change significantly. A new kitchen, bathroom, laundry area, or commercial space may require new connections or modifications to an existing system. We can help assess the existing plumbing and determine what needs to be installed, replaced, or adjusted to support the project.\n\nQuality installation can also help reduce future plumbing problems. Proper connections, appropriate materials, good water flow, and correct drainage all contribute to a more dependable system. NorthPeak aims to provide plumbing installation work that is carefully planned, professionally completed, and suited to the long-term needs of your property.",
    features: [
      "New plumbing installations",
      "Water supply line installation",
      "Fixture installation",
      "Bathroom plumbing installation",
      "Kitchen plumbing installation",
      "Laundry plumbing connections",
      "Drain and waste pipe installation",
      "Plumbing replacements and upgrades",
      "Residential plumbing installation",
      "Commercial plumbing installation",
    ],
    icon: PipetteIcon,
    image: "/images/air-conditioning.jpg",
    slug: "plumbing-installation",
  },

  {
    title: "Drain Cleaning",
    description:
      "Expert drain cleaning services to keep your plumbing flowing smoothly.",
    details:
      "Slow or blocked drains are more than a minor inconvenience. A recurring blockage can affect the way your plumbing system operates and may eventually lead to unpleasant odors, standing water, backups, or other plumbing problems. NorthPeak Heating & Air provides professional drain cleaning services to help restore proper drainage and keep your plumbing system functioning smoothly.\n\nDrain blockages can develop for many reasons. Kitchen drains may accumulate grease and food particles, bathroom drains can collect hair and soap residue, while larger drainage lines can develop more serious obstructions over time. Simply using household drain products may provide temporary relief without addressing the underlying problem.\n\nOur approach focuses on identifying the likely cause of the blockage and clearing the affected drain effectively. We can assess recurring drainage problems and determine whether the issue is isolated to a single fixture or connected to a larger section of the plumbing system.\n\nRegular attention to drainage problems can help prevent more serious disruptions. If you notice slow drainage, recurring blockages, unpleasant smells, gurgling sounds, or water backing up into fixtures, professional drain cleaning can help identify and address the problem before it becomes more disruptive.",
    features: [
      "Kitchen drain cleaning",
      "Bathroom drain cleaning",
      "Sink and fixture drain clearing",
      "Shower and bathtub drain cleaning",
      "Slow drain diagnosis",
      "Recurring blockage assessment",
      "Drain obstruction removal",
      "Drain flow testing",
      "Drain maintenance recommendations",
      "Residential and commercial drain cleaning",
    ],
    icon: BrushCleaning,
    image: "/images/air-conditioning.jpg",
    slug: "drain-cleaning",
  },

  {
    title: "Consultation & Maintenance",
    description:
      "Comprehensive HVAC system evaluations and routine maintenance services.",
    details:
      "Regular HVAC maintenance is one of the simplest ways to keep a heating and cooling system performing reliably throughout the year. At NorthPeak Heating & Air, our consultation and maintenance services are designed to give homeowners and businesses a clearer understanding of their HVAC systems while helping identify potential problems before they become major repairs.\n\nA maintenance visit provides an opportunity to inspect the condition and performance of the system. Our team can assess important components, examine airflow, review system operation, and identify signs of wear or developing problems. These inspections can be particularly useful for older systems or equipment that has not received professional maintenance for an extended period.\n\nConsultation is also valuable when you are considering an HVAC upgrade, replacement, or improvement to your property's comfort and efficiency. Rather than choosing equipment based only on price or appearance, it is important to consider the size of the property, existing infrastructure, usage requirements, and long-term operating needs.\n\nWith regular maintenance and professional guidance, property owners can make more informed decisions about their HVAC systems. NorthPeak provides practical recommendations based on the condition of your equipment and the needs of your property, helping you plan maintenance, repairs, upgrades, or replacement when necessary.",
    features: [
      "HVAC system inspections",
      "Preventive maintenance",
      "Seasonal HVAC tune-ups",
      "System performance evaluations",
      "Airflow assessments",
      "Thermostat checks",
      "Filter and component inspections",
      "HVAC replacement consultations",
      "Energy efficiency assessments",
      "Maintenance planning and recommendations",
    ],
    icon: PhoneCallIcon,
    image: "/images/air-conditioning.jpg",
    slug: "consultation-and-maintenance",
  },
];
