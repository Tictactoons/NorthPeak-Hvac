export interface Testimonial {
  name: string;
  role: string;
  location: string;
  image: string;
  review: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Sarah Johnson",
    role: "Homeowner",
    location: "Austin, TX",
    image: "/images/testimonials/sarah.jpg",
    review:
      "Quick, professional service. Our AC was fixed the same day and the technician explained everything clearly.",
  },
  {
    name: "Michael Carter",
    role: "Homeowner",
    location: "Dallas, TX",
    image: "/images/testimonials/michael.jpg",
    review:
      "Excellent maintenance plan. Our heating system has never run better after NorthPeak's yearly servicing.",
  },
  {
    name: "David Brooks",
    role: "Business Owner",
    location: "Houston, TX",
    image: "/images/testimonials/david.jpg",
    review:
      "NorthPeak handled our commercial HVAC installation professionally and kept our office comfortable throughout the project.",
  },
];