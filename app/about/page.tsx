import Image from "next/image";
import { companyStory, trustPoints, companyValues } from "@/data/company";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn more about NorthPeak Heating & Air and our commitment to reliable home comfort services.",
};

export default function AboutPage() {
  return (
    <main>
      {/* About Hero */}
      <section className="bg-muted py-20">
        <div className="mx-auto w-full max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            About NorthPeak
          </p>

          <h1 className="mt-2 text-4xl font-bold sm:text-5xl">
            Reliable Comfort Starts With the Right Team
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            {companyStory}
          </p>
        </div>
      </section>

      {/* About NorthPeak */}
      <section className="py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="relative min-h-100">
            <Image
              src="/images/about.jpg"
              alt="NorthPeak Heating & Air team"
              fill
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              About NorthPeak
            </p>

            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
              Keeping Homes and Businesses Comfortable
            </h2>

            <p className="mt-6 leading-7 text-muted-foreground">
              {companyStory}
            </p>

            <p className="mt-4 leading-7 text-muted-foreground">
              From heating and cooling systems to plumbing services, our goal is
              to provide dependable solutions that make everyday life more
              comfortable. We focus on professional workmanship, clear
              communication, and service that customers can rely on.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-muted py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Why Choose NorthPeak
            </p>

            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
              Service You Can Count On
            </h2>

            <p className="mt-4 text-muted-foreground">
              We combine professional expertise with dependable service to help
              keep your home or business comfortable throughout the year.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {trustPoints.map((point) => (
              <div
                key={point}
                className="rounded-lg bg-background p-6 text-center"
              >
                <h3 className="text-xl font-semibold">{point}</h3>

                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  Our team is committed to providing dependable service and
                  professional solutions that you can rely on.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Our Values
            </p>

            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
              What Guides Our Work
            </h2>

            <p className="mt-4 text-muted-foreground">
              The principles behind how we serve our customers and approach
              every project.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {companyValues.map((value) => (
              <div key={value.title} className="rounded-lg border p-6">
                <h3 className="text-xl font-semibold">{value.title}</h3>

                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary-foreground sm:text-4xl">
            Ready to Get Started?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/80">
            Whether you need a repair, a new installation, or routine
            maintenance, NorthPeak is ready to help keep your home or business
            comfortable.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/contact">
              <Button
                size="lg"
                variant="secondary"
                className="hover:bg-gray-950 hover:text-white hover:px-5"
              >
                Book a Service
              </Button>
            </Link>

            <Link href="/services">
              <Button
                size="lg"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              >
                Explore Our Services
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
