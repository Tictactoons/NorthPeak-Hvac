"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { navLinks } from "@/data/navigation";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function Navbar() {
  return (
    <nav className="flex items-center border-b justify-between px-4 py-4 sm:px-6 lg:px-8 sticky top-0 z-50 bg-background/55 backdrop-blur">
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

        <Button
          className="bg-primary text-white text-sm px-5 rounded-lg hover:bg-blue-950"
        >
          <Link href="/contact">Contact</Link>
        </Button>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden">
        <Sheet>
          <SheetTrigger>
             <button
    type="button"
    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-input bg-background"
  >
              <Menu className="h-6 w-6" />
              <span className="sr-only">Open menu</span>
            </button>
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
                <Button className="mt-2 px-4 hover:bg-blue-950">
                  <Link href="/contact">Contact</Link>
                </Button>
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
