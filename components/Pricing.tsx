"use client";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const Pricing = () => {
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");

  const pricingPlans = [
    {
      name: "Residential Plumbing",
      description: "Reliable HVAC care for your home.",
      monthly: 149,
      annual: 1490,
      features: [
        "Complete HVAC inspection",
        "Filter replacement",
        "System performance check",
        "Priority scheduling",
      ],
    },
    {
      name: "Commercial Plumbing",
      description: "Professional HVAC solutions for your business.",
      monthly: 299,
      annual: 2990,
      features: [
        "Commercial HVAC inspection",
        "Preventive maintenance",
        "System performance monitoring",
        "Priority service",
      ],
    },
    {
      name: "Service & Maintenance",
      description: "Keep your HVAC system running efficiently year-round.",
      monthly: 99,
      annual: 990,
      features: [
        "Routine system maintenance",
        "Filter replacement",
        "Safety inspection",
        "Repair recommendations",
      ],
    },
  ];

  return (
    <section className="py-20">
      {/* Heading */}
      <div className="mx-auto max-w-2xl text-center w-full px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">
          Pricing
        </p>

        <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
          Simple, Transparent Pricing
        </h2>

        <p className="mt-4 text-muted-foreground">
          Choose the HVAC service plan that works best for your home or
          business.
        </p>
      </div>

      {/* Billing Toggle */}
      <div className="mt-8 flex items-center justify-center gap-3">
        <span className="text-sm font-medium">Monthly</span>

        <Switch
          checked={billing === "annual"}
          onCheckedChange={(checked) =>
            setBilling(checked ? "annual" : "monthly")
          }
        />

        <span className="text-sm font-medium">Annual</span>
      </div>

      {/* Pricing Cards */}
      <div className="mx-auto mt-12 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
  <div className="grid gap-6 md:grid-cols-3">
        {pricingPlans.map((plan) => {
          const price = billing === "monthly" ? plan.monthly : plan.annual;

          return (
            <Card key={plan.name} className="rounded-sm outline-none">
              <CardContent className="p-4 ">
                <h3 className="text-xl font-semibold">{plan.name}</h3>

                <div className="mt-6">
                  <span className="text-4xl font-bold">${price}</span>

                  <span className="text-muted-foreground">
                    /{billing === "monthly" ? "month" : "year"}
                  </span>
                </div>

                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm"
                    >
                      <Check className="h-4 w-4 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className="mt-6 w-full">Get Started</Button>
              </CardContent>
            </Card>
          );
        })}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
