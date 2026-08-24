import Image from "next/image";
import Link from "next/link";

import { featuredPosts } from "@/data/blog";
import { ArrowRight } from "lucide-react";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Read helpful HVAC tips, maintenance advice, energy-saving ideas, and home comfort insights from NorthPeak Heating & Air.",
};

export default function BlogPage() {
  return (
    <main>
      {/* Blog Hero */}
      <section className="bg-muted py-20">
        <div className="mx-auto w-full max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            Our Blog
          </p>

          <h1 className="mt-2 text-4xl font-bold sm:text-5xl">
            HVAC Tips & Insights
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Helpful advice, maintenance tips, and insights to help you get
            more from your heating and cooling systems.
          </p>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredPosts.map((post) => (
              <article
                key={post.slug}
                className="overflow-hidden rounded-lg border bg-background"
              >
                <div className="relative aspect-video">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="p-6">
                  <p className="text-sm font-medium text-primary">
                    {post.category}
                  </p>

                  <p className="mt-2 text-sm text-muted-foreground">
                    {post.date}
                  </p>

                  <h2 className="mt-3 text-xl font-semibold">
                    {post.title}
                  </h2>

                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {post.excerpt}
                  </p>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                  >
                    Read More
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}