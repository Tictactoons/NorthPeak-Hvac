import { Services } from "@/components/Services";
import { Button } from "@/components/ui/button";
import Link from "next/link";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore NorthPeak Heating & Air's professional HVAC, heating, cooling, and plumbing services.",
};

export default function ServicesPage() {
  return (
    <main>
      <section className="bg-muted py-20">
        <div className="mx-auto w-full max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            Our Services
          </p>

          <h1 className="mt-2 text-4xl font-bold sm:text-5xl">
            Heating & Cooling Services You Can Trust
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            From installation and repairs to routine maintenance, NorthPeak
            provides dependable HVAC solutions for homes and businesses.
          </p>
        </div>
      </section>
      <Services showHeader={false} />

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

          <div className="mt-8 flex justify-center gap-4 ">

            <Link href="/contact">
              <Button
                size="lg"
                className="border-primary-foreground text-primary-foreground hover:bg-white hover:text-gray-950 px-3 hover:px-5 transition-all duration-300"
              >
                Book a Service
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}