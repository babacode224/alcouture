import { Link } from "wouter";
import { Diamond, MapPin, Mail, Phone, Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#221d10] text-white/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex justify-start">
              <img src="/logo.png" alt="AL Couture" className="w-24 h-24 rounded-full object-cover drop-shadow-[0_0_15px_rgba(200,155,83,0.3)] hover:scale-105 transition-transform" />
            </div>
            <p className="text-sm leading-relaxed text-white/60">
              A legacy of elegance and a future of innovation. AL Couture & Fashion Academy is dedicated to creating an artisan fashion.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary/80 hover:text-primary-foreground transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary/80 hover:text-primary-foreground transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary/80 hover:text-primary-foreground transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Explore Shop */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-4">
              Explore Shop
            </h4>
            <ul className="space-y-2.5">
              {["New Arrivals", "Bespoke Bridal", "Evening Wear", "Accessories", "About Us"].map((item) => (
                <li key={item}>
                  <Link
                    href={item === "About Us" ? "/about" : "/shop"}
                    className="text-sm text-white/60 hover:text-primary transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* The Academy */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-4">
              The Academy
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: "Course Catalogue", href: "/academy" },
                { label: "Admissions", href: "/academy#admissions" },
                { label: "Student Showcase", href: "/gallery" },
                { label: "Scholarships", href: "/academy#scholarships" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/60 hover:text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span className="text-sm text-white/60">
                  10 Fashion Avenue, Design District, Paris, France 75001
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <a
                  href="mailto:contact@alcouture.com"
                  className="text-sm text-white/60 hover:text-primary transition-colors"
                >
                  contact@alcouture.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <a
                  href="tel:+33123456789"
                  className="text-sm text-white/60 hover:text-primary transition-colors"
                >
                  +33 1 23 45 67 89
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            © 2025 AL COUTURE & FASHION ACADEMY. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-xs text-white/40 hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-xs text-white/40 hover:text-primary transition-colors">
              Terms of Service
            </Link>
            <Link href="#" className="text-xs text-white/40 hover:text-primary transition-colors">
              Shipping & Returns
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
