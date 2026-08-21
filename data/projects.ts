export interface Project {
  title: string;
  image: string;
}

export interface ProjectCategory {
  name: string;
  projects: Project[];
}

export const projectCategories: Record<string, ProjectCategory> = {
  residential: {
    name: "Residential HVAC",
    projects: [
      {
        title: "Central AC Installation",
        image: "/images/hvacimage.webp",
      },
      {
        title: "Home Furnace Installation",
        image: "/images/hvacimage.webp",
      },
      {
        title: "Residential AC Repair",
        image: "/images/hvacimage.webp",
      },
      {
        title: "Ductwork Installation",
        image: "/images/hvacimage.webp",
      },
      {
        title: "Heat Pump Installation",
        image: "/images/hvacimage.webp",
      },
      {
        title: "Home HVAC Maintenance",
        image: "/images/hvacimage.webp",
      },
    ],
  },

  commercial: {
    name: "Commercial HVAC",
    projects: [
      {
        title: "Commercial Rooftop Unit",
        image: "/images/hvacimage.webp",
      },
      {
        title: "Office HVAC Installation",
        image: "/images/hvacimage.webp",
      },
      {
        title: "Warehouse Cooling System",
        image: "/images/hvacimage.webp",
      },
      {
        title: "Commercial Air Conditioning",
        image: "/images/hvacimage.webp",
      },
      {
        title: "Building HVAC Upgrade",
        image: "/images/hvacimage.webp",
      },
      {
        title: "Commercial HVAC Maintenance",
        image: "/images/hvacimage.webp",
      },
    ],
  },

  maintenance: {
    name: "Service & Maintenance",
    projects: [
      {
        title: "Annual HVAC Inspection",
        image: "/images/hvacimage.webp",
      },
      {
        title: "AC System Tune-Up",
        image: "/images/hvacimage.webp",
      },
      {
        title: "Furnace Maintenance",
        image: "/images/hvacimage.webp",
      },
      {
        title: "Filter Replacement",
        image: "/images/hvacimage.webp",
      },
      {
        title: "System Performance Check",
        image: "/images/hvacimage.webp",
      },
      {
        title: "Preventive HVAC Service",
        image: "/images/hvacimage.webp",
      },
    ],
  },
};