import Link from "next/link";
import Image from "next/image";
import {
  Snowflake,
  Flame,
  Wrench,
  ArrowRight,
  PipetteIcon,
  BrushCleaning,
  PhoneCallIcon,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

export function Services() {
  const services = [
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

  return (
    <section className="py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            Our Services
          </p>

          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
            Complete Heating & Cooling Solutions
          </h2>

          <p className="mt-4 text-muted-foreground">
            From emergency repairs to full system installations, NorthPeak
            delivers dependable HVAC services that keep your home comfortable
            every season.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <Card
                key={service.title}
                className="transition-shadow hover:shadow-lg rounded-none"
              >
                <CardContent className="p-6">
                  <div className="relative h-56 w-full">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="mb-5 inline-flex text-primary">
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="text-xl font-semibold">{service.title}</h3>

                  <p className="mt-3 text-sm text-muted-foreground">
                    {service.description}
                  </p>

                  <Link
                    href="/services"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                  >
                    Learn More
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
