"use client";

import Link from "next/link";
import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function Navbar() {
  const navLinks = [
    {
      name: "Home",
      href: "/",
    },
    {
      name: "Services",
      href: "/services",
    },
    {
      name: "About",
      href: "/about",
    },
    {
      name: "Projects",
      href: "/projects",
    },
  ];

  return (
    <nav className="flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
      {/* Logo */}
      <Link href="/" className="text-lg font-bold sm:text-xl">
        NorthPeak
      </Link>

      {/* Desktop Navigation */}
      <div className="hidden items-center gap-6 md:flex">
        {navLinks.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className="text-sm font-medium transition-colors hover:text-blue-900"
          >
            {link.name}
          </Link>
        ))}

        <Button className="bg-primary text-white text-sm px-5 rounded-lg hover:bg-blue-950">Contact</Button>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden">
        <Sheet>
          <SheetTrigger>
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Open menu</span>
            </Button>
          </SheetTrigger>

          <SheetContent>
            <SheetHeader>
              <SheetTitle className="font-bold">NorthPeak</SheetTitle>
            </SheetHeader>

            <div className="mt-3 flex flex-col gap-6 px-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium transition-colors hover:text-blue-900"
                >
                  {link.name}
                </Link>
              ))}

              <Link href="/contact">
                <Button className="mt-2 px-4 hover:bg-blue-950">Contact</Button>
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
