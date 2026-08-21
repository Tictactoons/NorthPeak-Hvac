import Link from "next/link";

import {
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import { quickLinks, footerServices } from "@/data/footer";



const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white ">
      <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="text-2xl font-bold">
              NorthPeak
            </Link>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Keeping homes and businesses comfortable with trusted HVAC
              solutions and reliable service all year long.
            </p>

   {/* 
            <div className="mt-6 flex gap-4">
              <Facebook className="h-5 w-5 cursor-pointer text-slate-300 transition hover:text-white" />
              <Instagram className="h-5 w-5 cursor-pointer text-slate-300 transition hover:text-white" />
              <Twitter className="h-5 w-5 cursor-pointer text-slate-300 transition hover:text-white" />
              <Linkedin className="h-5 w-5 cursor-pointer text-slate-300 transition hover:text-white" />
            </div>
            */}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold">Quick Links</h3>

            <div className="mt-4 flex flex-col gap-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm text-slate-300 transition hover:text-white"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold">Services</h3>

            <div className="mt-4 flex flex-col gap-3">
              {footerServices.map((service) => (
                <p key={service} className="text-sm text-slate-300">
                  {service}
                </p>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold">Contact</h3>

            <div className="mt-4 flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 text-white" />
                <span className="text-sm text-slate-300">(555) 123-4567</span>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 text-white" />
                <span className="text-sm text-slate-300">
                  hello@northpeakhvac.com
                </span>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-white" />
                <span className="text-sm text-slate-300">
                  123 Main Street
                  <br />
                  Austin, TX
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-700 pt-8 text-sm text-slate-400 md:flex-row">
          <p>© 2026 NorthPeak Heating & Air. All rights reserved.</p>

          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>

            <Link href="/terms" className="hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
