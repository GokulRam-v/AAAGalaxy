import React from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Instagram,
  LogIn,
  LogOut,
  Mail,
  Phone,
  UserPlus,
  X,
} from "lucide-react";
import { BRAND_CONTACT } from "@/lib/data";
import { cn } from "@/lib/utils";

/**
 * Slide-out glassmorphic navigation drawer for mobile and tablet screens.
 */
export function MobileDrawer({
  open,
  onClose,
  navItems,
  isRouteActive,
  pathname,
  isAuthenticated,
  profile,
  cartCount,
  onSignOut,
}) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          />
          <motion.aside
            key="side-drawer"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col justify-between border-r border-white/15 bg-[#131313]/80 backdrop-blur-xl shadow-2xl"
            aria-label="Main Navigation"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/images/logo-a.png"
                    alt="AAA GALAXY"
                    className="h-7 w-7 rounded-full object-cover border border-[#d4af37]/40"
                  />
                  <span className="font-serif text-[20px] font-bold tracking-widest text-[#d4af37]">
                    AAA GALAXY
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="Close Menu"
                  onClick={onClose}
                  className="rounded-full p-1.5 text-[#d0c5af] hover:bg-white/5 hover:text-[#d4af37] active:scale-95 transition-all duration-200 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex flex-col gap-2 px-4 py-6">
                {navItems.map((item) => {
                  const active = isRouteActive(item.href);
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      to={item.href}
                      onClick={onClose}
                      className={cn(
                        "flex items-center gap-3.5 rounded-xl px-4 py-3 text-[13px] font-semibold tracking-[0.08em] transition-all duration-200",
                        active
                          ? "border border-[#d4af37]/40 bg-[#d4af37]/20 text-[#d4af37]"
                          : "text-[#d0c5af] hover:bg-white/5 hover:text-[#d4af37]"
                      )}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="border-t border-white/10 px-5 py-4 space-y-3">
              {isAuthenticated ? (
                <div className="flex items-center justify-between gap-2 rounded-xl border border-[#4d4635]/50 bg-[#1c1b1b]/80 px-3 py-2">
                  <Link
                    to="/profile"
                    onClick={onClose}
                    className="flex min-w-0 items-center gap-2.5"
                  >
                    <img
                      src={profile.avatar}
                      alt={profile.displayName}
                      className="h-7 w-7 rounded-full object-cover border border-[#d4af37]/50"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-[12px] font-semibold text-[#e5e2e1]">
                        {profile.displayName}
                      </p>
                      <p className="truncate text-[10px] text-[#f2ca50]">
                        {profile.tier}
                      </p>
                    </div>
                  </Link>
                  <button
                    type="button"
                    aria-label="Log Out"
                    onClick={onSignOut}
                    className="rounded-lg p-1.5 text-[#d0c5af] hover:bg-white/5 hover:text-[#f2ca50] transition-colors cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to="/login"
                    onClick={onClose}
                    className={cn(
                      "flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-[11px] font-semibold tracking-[0.06em] uppercase transition-all",
                      pathname === "/login" || pathname === "/signin"
                        ? "border-[#f2ca50] bg-[#d4af37]/20 text-[#f2ca50]"
                        : "border-[#d4af37]/40 bg-[#d4af37]/10 text-[#f2ca50] hover:bg-[#d4af37]/20"
                    )}
                  >
                    <LogIn className="h-3.5 w-3.5" />
                    <span>Sign In</span>
                  </Link>
                  <Link
                    to="/signup"
                    onClick={onClose}
                    className={cn(
                      "flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-[11px] font-semibold tracking-[0.06em] uppercase transition-all",
                      pathname === "/signup"
                        ? "bg-[#f2ca50] text-[#241a00]"
                        : "bg-gradient-to-r from-[#d4af37] to-[#e8c176] text-[#241a00] hover:brightness-110"
                    )}
                  >
                    <UserPlus className="h-3.5 w-3.5" />
                    <span>Sign Up</span>
                  </Link>
                </div>
              )}

              <Link
                to="/cart"
                onClick={onClose}
                className="flex items-center justify-between text-[13px] text-[#d0c5af] hover:text-[#f2ca50] transition-colors"
              >
                <span>Your Bag</span>
                <span className="rounded-full bg-[#d4af37]/20 px-2 py-0.5 text-[11px] font-semibold text-[#f2ca50]">
                  {cartCount}
                </span>
              </Link>
              <div className="flex items-center gap-2 pt-1">
                <a
                  href={BRAND_CONTACT.phoneHref}
                  aria-label="Call Atelier"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#4d4635]/60 bg-[#1c1b1b] text-[#f2ca50] hover:border-[#f2ca50] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5" />
                </a>
                <a
                  href={BRAND_CONTACT.emailHref}
                  aria-label="Email Atelier"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#4d4635]/60 bg-[#1c1b1b] text-[#f2ca50] hover:border-[#f2ca50] transition-colors"
                >
                  <Mail className="h-3.5 w-3.5" />
                </a>
                <a
                  href={BRAND_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#d4af37]/40 bg-[#d4af37]/10 px-2.5 py-1.5 text-[11px] font-medium text-[#f2ca50] hover:bg-[#d4af37]/20 transition-colors"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  <span>Instagram</span>
                </a>
              </div>
              <p className="text-[12px] text-[#d0c5af]/70">
                Bespoke Resin &amp; Kundan Artistry
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
