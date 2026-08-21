import Image from "next/image";
import { partners } from "@/data/partners";

const Partners = () => {
  return (
    <section className="py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            Our Partners
          </p>

          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
            Trusted Brand Partners
          </h2>

          <p className="mt-4 text-muted-foreground">
            We install and service equipment from leading HVAC manufacturers.
          </p>
        </div>

        {/* Logo Grid */}
        <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="flex h-24 items-center justify-center rounded-sm border bg-background p-6 transition hover:shadow-md"
            >
              <Image
                src={partner.logo}
                alt={`${partner.name} logo`}
                width={120}
                height={50}
                className="max-h-10 w-auto object-contain grayscale transition duration-300 hover:grayscale-0"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;
