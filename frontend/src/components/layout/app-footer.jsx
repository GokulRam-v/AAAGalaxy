import React from "react";
import { Link } from "react-router-dom";
import { Award, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { useStore } from "@/context/store-context";
import { BRAND_CONTACT } from "@/lib/data";

/**
 * Global AAA Galaxy site footer with brand info, links, and concierge contacts.
 */
export function AppFooter() {
  const { isAuthenticated, profile } = useStore();

  return (
    <footer className="mt-auto border-t border-[#4d4635]/40 bg-[#0e0e0e] text-[#d0c5af]">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Story */}
          <div className="space-y-3 sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img
                src="/images/logo-a.png"
                alt="AAA GALAXY"
                className="h-8 w-8 rounded-full border border-[#d4af37]/40 object-cover"
              />
              <span className="font-serif text-[20px] font-bold tracking-widest text-[#f2ca50]">
                AAA GALAXY
              </span>
            </Link>
            <p className="text-[13px] leading-[20px] text-[#d0c5af]/85 max-w-xs">
              Bespoke handcrafted resin art, heritage Kundan jewelry, and
              celestial home accents designed for modern royalty.
            </p>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase text-[#f2ca50]">
              <Award className="h-3.5 w-3.5" />
              <span>10-Stamp Royal Loyalty Club</span>
            </div>
            <div>
              <a
                href={BRAND_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#1c1b1b] px-3.5 py-1.5 text-[12px] font-medium text-[#f2ca50] hover:border-[#f2ca50] hover:bg-[#d4af37]/10 transition-colors"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>{BRAND_CONTACT.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Shop & Explore */}
          <div className="space-y-3">
            <h3 className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#f2ca50]">
              SHOP ATELIER
            </h3>
            <ul className="space-y-2 text-[13px]">
              <li>
                <Link to="/" className="hover:text-[#f2ca50] transition-colors">
                  Home Showcase
                </Link>
              </li>
              <li>
                <Link
                  to="/collections"
                  className="hover:text-[#f2ca50] transition-colors"
                >
                  All Collections
                </Link>
              </li>
              <li>
                <Link
                  to="/wishlist"
                  className="hover:text-[#f2ca50] transition-colors"
                >
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link
                  to="/cart"
                  className="hover:text-[#f2ca50] transition-colors"
                >
                  Shopping Bag
                </Link>
              </li>
            </ul>
          </div>

          {/* Member Services */}
          <div className="space-y-3">
            <h3 className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#f2ca50]">
              MEMBER SERVICES
            </h3>
            <ul className="space-y-2 text-[13px]">
              <li>
                <Link
                  to="/loyalty"
                  className="hover:text-[#f2ca50] transition-colors"
                >
                  Loyalty &amp; Rewards
                </Link>
              </li>
              <li>
                <Link
                  to="/orders"
                  className="hover:text-[#f2ca50] transition-colors"
                >
                  Order Tracking &amp; History
                </Link>
              </li>
              <li>
                <Link
                  to="/support"
                  className="hover:text-[#f2ca50] transition-colors"
                >
                  Help &amp; Support
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-[#f2ca50] transition-colors"
                >
                  Contact &amp; Socials
                </Link>
              </li>
              {isAuthenticated ? (
                <li>
                  <Link
                    to="/profile"
                    className="hover:text-[#f2ca50] transition-colors"
                  >
                    {profile.displayName}&rsquo;s Account
                  </Link>
                </li>
              ) : (
                <>
                  <li>
                    <Link
                      to="/login"
                      className="hover:text-[#f2ca50] transition-colors"
                    >
                      Royal Member Sign In
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/signup"
                      className="hover:text-[#f2ca50] transition-colors"
                    >
                      Create Account (+250 pts)
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>

          {/* Concierge Info */}
          <div className="space-y-3">
            <h3 className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#f2ca50]">
              BOUTIQUE CONCIERGE
            </h3>
            <div className="space-y-2.5 text-[13px] text-[#d0c5af]/85">
              <p className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-[#d4af37] shrink-0 mt-0.5" />
                <span>{BRAND_CONTACT.location}</span>
              </p>
              <a
                href={BRAND_CONTACT.phoneHref}
                className="flex items-center gap-2 hover:text-[#f2ca50] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#d4af37] shrink-0" />
                <span>{BRAND_CONTACT.phoneDisplay}</span>
              </a>
              <a
                href={BRAND_CONTACT.emailHref}
                className="flex items-center gap-2 break-all hover:text-[#f2ca50] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#d4af37] shrink-0" />
                <span>{BRAND_CONTACT.email}</span>
              </a>
              <a
                href={BRAND_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#f2ca50] transition-colors"
              >
                <Instagram className="h-4 w-4 text-[#d4af37] shrink-0" />
                <span>Instagram ({BRAND_CONTACT.instagramHandle})</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#4d4635]/30 pt-6 text-[12px] text-[#99907c]">
          <p>&copy; {new Date().getFullYear()} AAA GALAXY. Handcrafted Luxury.</p>
          <p>Responsive across phones, tablets, laptops &amp; desktops.</p>
        </div>
      </div>
    </footer>
  );
}
