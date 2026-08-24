import { services } from "@/data/services";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { Metadata } from "next";

interface ServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;

  const service = services.find((service) => service.slug === slug);

  if (!service) {
    return {
      title: "Service Not Found",
      description: "The requested service could not be found.",
    };
  }

  return {
    title: service.title,
    description: service.description,
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;

  const service = services.find((service) => service.slug === slug);

  if (!service) {
    return <h1>Service not found</h1>;
  }

  return (
    <main>
      <section className="py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="flex flex-col justify-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Our Services
            </p>

            <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
              {service.title}
            </h1>

            <p className="mt-6 text-lg text-muted-foreground">
              {service.description}
            </p>
          </div>

          <div className="relative h-100 w-full">
            <Image
              src={service.image}
              alt={service.title}
              fill
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold">{service.title} Services</h2>

            <p className="mt-6 leading-7 text-muted-foreground">
              {service.details.split("\n\n").map((paragraph) => (
                <p key={paragraph} className="leading-7">
                  {paragraph}
                </p>
              ))}
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold">What We Provide</h3>

            <ul className="mt-6 space-y-3">
              {service.features.map((feature) => (
                <li key={feature} className="text-muted-foreground">
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">
              Need Help With Your {service.title}?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-primary/60">
              Our team is ready to help with reliable service and professional
              solutions for your home or business.
            </p>

            <div className="mt-12 text-center">
              <Link href="/contact">
                <Button size="lg" className="px-4">
                  Book a Service
                  <ArrowUpRight />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
