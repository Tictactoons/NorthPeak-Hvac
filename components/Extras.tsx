import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Check, ArrowUpRight } from "lucide-react";

export function Extras() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="grid items-center gap-12 md:grid-cols-2">
        {/* Left Image */}
        <div className="relative overflow-hidden rounded-2xl order-1">
          <Image
            src="/images/pngtree-hvac-technician-performing-maintenance-on-a-commercial-air-conditioning-system-with-png-image_18106148.webp"
            alt="NorthPeak HVAC technician servicing an air conditioning system"
            width={800}
            height={900}
            className="h-auto w-full object-cover "
            priority
          />
        </div>

        {/* Right Content */}
        <div className="order-2">
          <h1 className="max-w-2xl text-3xl font-bold tracking-tight lg:text-4xl font-heading">
            Taking regular plumbing care will save you time and money
          </h1>

          <p className="mt-6 max-w-xl lg:text-2xl sm:text-md text-md text-muted-foreground">
            Regular plumbing maintenance can prevent costly repairs, extend the
            lifespan of your plumbing system, and ensure your home remains safe
            and comfortable.
          </p>

          {/* Trust Points */}
          <div className="mt-8 flex-row items-center gap-6">
            {[
              "Licensed Technicians",
              "24/7 Emergency Service",
              "Upfront Pricing",
            ].map((point) => (
              <div key={point} className="flex items-center gap-2">
                <Check className="h-5 w-5 text-primary" />
                <span className="text-base sm:text-base md:text-lg lg:text-lg">{point}</span>
              </div>
            ))}
          </div>

          {/* Buttons */}
          
            <Button size="lg" className="rounded-sm mt-6 flex">
              <Link href="/contact" className="px-2 text-xs font-medium flex gap-2">
                More About Us 
                <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
    </section>
  );
}
