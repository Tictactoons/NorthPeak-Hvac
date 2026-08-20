import Image from "next/image";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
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

const Testimonials = () => {
  return (
    <section className="py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            Testimonials
          </p>

          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
            What Our Customers Say
          </h2>

          <p className="mt-4 text-muted-foreground">
            Trusted by homeowners and businesses for reliable HVAC service.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="h-full rounded-sm">
              <CardContent className="flex h-full flex-col p-6">
                {/* Stars */}
                <div className="flex gap-1">
                  {[...Array(5)].map((_, index) => (
                    <Star
                      key={index}
                      className="h-4 w-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                {/* Review */}
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  &quot;{testimonial.review}&quot;
                </p>

                {/* Customer */}
                <div className="mt-auto flex items-center gap-3 pt-6">
                  <div className="relative h-12 w-12 overflow-hidden rounded-full">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>

                    <p className="text-sm text-muted-foreground">
                      {testimonial.role} • {testimonial.location}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
