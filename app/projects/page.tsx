import Image from "next/image";
import { projectCategories } from "@/data/projects";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore NorthPeak Heating & Air's completed HVAC, heating, cooling, and plumbing projects.",
};

export default function ProjectsPage() {
  return (
    <main>
      <section className="bg-muted py-20">
        <div className="mx-auto w-full max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            Our Projects
          </p>

          <h1 className="mt-2 text-4xl font-bold sm:text-5xl">
            Work We&apos;re Proud Of
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Explore a selection of residential, commercial, and maintenance
            projects completed by the NorthPeak team.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          {Object.values(projectCategories).map((category) => (
            <div key={category.name} className="mb-16 last:mb-0">
              <div className="mb-8">
                <h2 className="text-3xl font-bold">{category.name}</h2>

                <p className="mt-2 text-muted-foreground">
                  A selection of our {category.name.toLowerCase()} work.
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {category.projects.map((project) => (
                  <div
                    key={project.title}
                    className="group overflow-hidden rounded-lg border bg-background"
                  >
                    <div className="relative aspect-video">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    <div className="p-5">
                      <h3 className="text-lg font-semibold">{project.title}</h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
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
