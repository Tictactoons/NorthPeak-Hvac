
import Image from "next/image";
import Link from "next/link";
import { ArrowRight} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {featuredPosts} from "@/data/blog";
import { ArrowUpRight } from "lucide-react";

const FeaturedBlog = () => {
  return (
    <section className="py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            Featured Blog
          </p>

          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
            Tips & Insights for Every Season
          </h2>

          <p className="mt-4 text-muted-foreground">
            Helpful HVAC advice, maintenance tips, and energy-saving guides
            from our experts.
          </p>
        </div>

        {/* Blog Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredPosts.map((post) => (
            <Card
              key={post.slug}
              className="group overflow-hidden rounded-sm transition hover:shadow-lg"
            >
              <div className="relative aspect-5/3">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <CardContent className="flex h-full flex-col p-6">

                <div className="flex items-center justify-between">
                  <Badge variant="secondary">
                    {post.category}
                  </Badge>

                  <span className="text-xs text-muted-foreground">
                    {post.date}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-semibold">
                  {post.title}
                </h3>

                <p className="mt-3 text-sm text-muted-foreground">
                  {post.excerpt}
                </p>

                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-primary hover:underline"
                >
                  Read More
                  <ArrowRight className="h-4 w-4" />
                </Link>

              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-12 text-center">
          <Button variant="outline" asChild>
            <Link href="/blog">
              See More Blogs
            </Link>
            <ArrowUpRight />
          </Button>
        </div>

      </div>
    </section>
  )
}

export default FeaturedBlog
