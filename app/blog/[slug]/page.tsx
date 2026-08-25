import Image from "next/image";
import Link from "next/link";

import { featuredPosts } from "@/data/blog";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Metadata } from "next";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;

  const post = featuredPosts.find((post) => post.slug === slug);

  if (!post) {
    return {
      title: "Post Not Found",
      description: "The requested blog post could not be found.",
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;

  const post = featuredPosts.find((post) => post.slug === slug);

  if (!post) {
    return <h1>Post not found</h1>;
  }

  const paragraphs = post.content.split("\n\n");

  return (
    <main>
      <article>
        {/* Article Header */}
        <section className="py-16">
          <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Link>

            <p className="mt-8 text-sm font-semibold uppercase tracking-wide text-primary">
              {post.category}
            </p>

            <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
              {post.title}
            </h1>

            <p className="mt-4 text-sm text-muted-foreground">{post.date}</p>

            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              {post.excerpt}
            </p>
          </div>
        </section>

        {/* Article Image */}
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="relative aspect-video overflow-hidden">
            <Image
              src={post.image}
              alt={post.title}
              fill
              priority
              className="object-cover"
            />
          </div>
        </div>

        {/* Article Content */}
        <section className="py-16">
          <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-6 text-base leading-8 text-muted-foreground">
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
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

            <Link href="/blog">
              <Button
                size="lg"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              >
                <ArrowLeft />
                Back to Blog
              </Button>
            </Link>
          </div>
        </div>
      </section>
      </article>
    </main>
  );
}
