"use client";

import { useState } from "react";
import Image from "next/image";
import { projectCategories } from "@/data/projects";

const FeaturedProjects = () => {
  const [activeCategory, setActiveCategory] =
    useState<keyof typeof projectCategories>("residential");

  const activeProjects = projectCategories[activeCategory].projects;

  return (
    <>
      <div className="mt-10 overflow-x-auto px-5 border-b">
        <div className="flex min-w-max justify-center gap-8">
          {Object.entries(projectCategories).map(([key, category]) => (
            <button
              key={key}
              onClick={() =>
                setActiveCategory(key as keyof typeof projectCategories)
              }
              className={`relative pb-3 text-sm font-medium transition-colors md:text-md lg:text-xl ${
                activeCategory === key
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {category.name}

              {activeCategory === key && (
                <span className="absolute bottom-0 left-0 h-0.5 w-full bg-primary" />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {activeProjects.map((project) => (
          <div
            key={project.title}
            className="group relative aspect-4/3 overflow-hidden rounded-sm"
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />

            {/* Hover Overlay */}
            <div className="absolute inset-0 flex items-end bg-black/0 p-5 transition-colors duration-300 group-hover:bg-black/50">
              <p className="translate-y-4 text-sm font-medium text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {project.title}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default FeaturedProjects;
