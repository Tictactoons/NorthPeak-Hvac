import { Services } from "@/components/Services";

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
    </main>
  );
}