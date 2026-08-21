export interface BlogPost {
  title: string
  category: string
  date: string
  excerpt: string
  image: string
  slug: string
}

export const featuredPosts: BlogPost[] = [
  {
    title: "5 Signs Your AC Needs Maintenance",
    category: "Maintenance",
    date: "August 12, 2026",
    excerpt:
      "Learn the early warning signs before a small issue becomes an expensive repair.",
    image: "/images/blog/ac-maintenance.jpg",
    slug: "5-signs-your-ac-needs-maintenance",
  },
  {
    title: "How Smart Thermostats Save Money",
    category: "Energy Savings",
    date: "July 28, 2026",
    excerpt:
      "See how upgrading your thermostat can reduce energy bills year-round.",
    image: "/images/blog/smart-thermostat.jpg",
    slug: "how-smart-thermostats-save-money",
  },
  {
    title: "Is a Heat Pump Right for Your Home?",
    category: "Heating",
    date: "June 18, 2026",
    excerpt:
      "Compare heat pumps with traditional systems to choose the best option.",
    image: "/images/blog/heat-pump.jpg",
    slug: "is-a-heat-pump-right-for-your-home",
  },
]