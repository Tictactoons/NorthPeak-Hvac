import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Phone, Check } from "lucide-react";

export function Hero() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="grid items-center gap-12 md:grid-cols-2">
        {/* Left Content */}
        <div className="order-2 md:order-1">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">
            Your Comfort, Our Priority
          </p>

          <h1 className="max-w-2xl text-3xl font-bold tracking-tight lg:text-6xl">
            Reliable Heating & Cooling Services for Your Home
          </h1>

          <p className="mt-6 max-w-xl lg:text-2xl sm:text-md text-md text-muted-foreground">
            Professional HVAC installation, repair, and maintenance services
            designed to keep your home comfortable all year round.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row w-full">
            <Button size="lg">
              <Link href="/contact" className="px-4">Book a Service</Link>
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="flex items-center gap-2  hover:bg-green-50 hover:text-green-700"
            >
              <Link href="tel:+1234567890" className="px-4 flex gap-2">
                <Phone className="h-4 w-4" />
                <span>Call Now</span>
              </Link>
            </Button>
          </div>

          {/* Trust Points */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-6 items-center">
            <div className="flex items-center gap-2">
              <Check className="h-5 w-5 text-primary" />
              <span className="text-sm sm:text-xs lg:text-lg w-full">
                Licensed Technicians
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Check className="h-5 w-5 text-primary" />
              <span className="text-sm sm:text-xs sm:flex-row lg:text-lg w-full">
                24/7 Emergency Service
              </span>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative overflow-hidden rounded-2xl order-1 md:order-2">
          <Image
            src="/images/pngtree-hvac-technician-performing-maintenance-on-a-commercial-air-conditioning-system-with-png-image_18106148.webp"
            alt="NorthPeak HVAC technician servicing an air conditioning system"
            width={800}
            height={900}
            className="h-auto w-full object-cover "
            priority
          />
        </div>
      </div>
    </section>
  );
}
