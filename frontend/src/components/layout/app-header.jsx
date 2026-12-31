import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Award,
  Heart,
  HelpCircle,
  Home,
  LayoutGrid,
  Menu,
  MessageSquare,
  ReceiptText,
  Search,
  Share2,
  ShoppingBag,
  ShoppingCart,
  User,
} from "lucide-react";
import { useStore } from "@/context/store-context";
import { cn } from "@/lib/utils";
import { MobileDrawer } from "./mobile-drawer";

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/collections", label: "Collections", icon: LayoutGrid },
  { href: "/wishlist", label: "Wishlist", icon: Heart },
  { href: "/loyalty", label: "Loyalty", icon: Award },
  { href: "/orders", label: "Orders", icon: ReceiptText },
  { href: "/support", label: "Support", icon: HelpCircle },
  { href: "/contact", label: "Contact", icon: MessageSquare },
  { href: "/profile", label: "Profile", icon: User },
];

const DESKTOP_NAV_ITEMS = NAV_ITEMS.filter(
  (item) => !["/profile", "/support", "/contact"].includes(item.href)
);

/**
 * Sticky top header with desktop navigation, bag badge, account quick link, and mobile drawer trigger.
 */
export function AppHeader({
  variant = "storefront",
  showLogoEmblem = false,
  showSearch = true,
  bagIconStyle = "cart",
  taskTitle,
  productWishlisted = false,
  onToggleProductWishlist,
  onShareProduct,
  backHref,
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { cartCount, isAuthenticated, profile, signOut } = useStore();

  const isRouteActive = (href) => {
    if (href === "/") return pathname === "/";
    if (href === "/collections") {
      return (
        pathname.startsWith("/collections") || pathname.startsWith("/discover")
      );
    }
    if (href === "/support") {
      return pathname.startsWith("/support") || pathname.startsWith("/help");
    }
    return pathname.startsWith(href);
  };

  const handleSignOut = async () => {
    await signOut();
    setDrawerOpen(false);
    navigate("/login");
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#131313]/95 backdrop-blur-md border-b border-white/[0.06]">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8 py-2.5 lg:py-3">
          <div className="flex items-center gap-1.5">
            {backHref ? (
              <Link
                to={backHref}
                aria-label="Go Back"
                className="p-1.5 text-[#d4af37] hover:text-[#f2ca50] active:scale-95 transition-all duration-200 rounded-full hover:bg-white/5"
              >
                <ArrowLeft className="h-5 w-5" strokeWidth={1.75} />
              </Link>
            ) : null}
            <button
              aria-label="Menu"
              type="button"
              onClick={() => setDrawerOpen(true)}
              className={cn(
                "p-1.5 transition-all duration-200 active:scale-95 cursor-pointer rounded-full hover:bg-white/5 lg:hidden",
                showLogoEmblem
                  ? "text-[#d0c5af] hover:text-[#f2ca50]"
                  : "text-[#d4af37] hover:text-[#f2ca50]"
              )}
            >
              <Menu className="h-6 w-6" strokeWidth={1.75} />
            </button>

            {variant === "product" && (
              <Link
                to="/"
                className="hidden lg:flex items-center gap-2 font-serif text-[20px] font-bold tracking-widest text-[#f2ca50] whitespace-nowrap"
              >
                <img
                  src="/images/logo-a.png"
                  alt="AAA GALAXY Logo"
                  className="h-7 w-7 rounded-full object-cover border border-[#d4af37]/30"
                />
                <span>AAA GALAXY</span>
              </Link>
            )}
          </div>

          {variant === "storefront" && (
            <Link
              to="/"
              className="flex items-center gap-2 font-serif text-[18px] sm:text-[22px] leading-[28px] font-bold tracking-widest text-[#f2ca50] whitespace-nowrap"
            >
              {showLogoEmblem && (
                <img
                  src="/images/logo-a.png"
                  alt="AAA GALAXY Logo"
                  className="h-7 w-7 sm:h-8 sm:w-8 rounded-full object-cover border border-[#d4af37]/30"
                />
              )}
              <span>AAA GALAXY</span>
            </Link>
          )}

          {variant === "task" && (
            <h1 className="font-serif text-[19px] sm:text-[22px] leading-[28px] font-semibold tracking-wide text-[#e5e2e1] whitespace-nowrap">
              {taskTitle}
            </h1>
          )}

          {variant !== "task" && (
            <nav
              aria-label="Primary Desktop Navigation"
              className="hidden lg:flex items-center gap-0.5 xl:gap-1"
            >
              {DESKTOP_NAV_ITEMS.map((item) => {
                const active = isRouteActive(item.href);
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={cn(
                      "rounded-lg px-2.5 xl:px-3.5 py-2 text-[11px] xl:text-[12px] font-semibold tracking-[0.07em] uppercase whitespace-nowrap transition-all duration-200",
                      active
                        ? "border border-[#d4af37]/35 bg-[#d4af37]/15 text-[#f2ca50]"
                        : "text-[#d0c5af] hover:bg-white/5 hover:text-[#f2ca50]"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          )}

          {variant === "storefront" && (
            <div className="flex items-center gap-1 sm:gap-2">
              {showSearch && (
                <Link
                  to="/collections"
                  aria-label="Search"
                  className={cn(
                    "p-1.5 transition-all duration-200 active:scale-95 rounded-full hover:bg-white/5",
                    pathname.startsWith("/collections")
                      ? "text-[#f2ca50]"
                      : showLogoEmblem
                        ? "text-[#d0c5af] hover:text-[#f2ca50]"
                        : "text-[#d4af37] hover:text-[#f2ca50]"
                  )}
                >
                  <Search
                    className="h-[20px] w-[20px] sm:h-[22px] sm:w-[22px]"
                    strokeWidth={1.75}
                  />
                </Link>
              )}
              <Link
                to="/cart"
                aria-label="Shopping Bag"
                className="relative p-1.5 text-[#d4af37] hover:text-[#f2ca50] active:scale-95 transition-all duration-200 rounded-full hover:bg-white/5"
              >
                {bagIconStyle === "bag" ? (
                  <ShoppingBag
                    className="h-[20px] w-[20px] sm:h-[22px] sm:w-[22px]"
                    strokeWidth={1.75}
                  />
                ) : (
                  <ShoppingCart
                    className="h-[20px] w-[20px] sm:h-[22px] sm:w-[22px]"
                    strokeWidth={1.75}
                  />
                )}
                {cartCount > 0 &&
                  (bagIconStyle === "bag" ? (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#d4af37] text-[10px] font-bold text-[#241a00]">
                      {cartCount}
                    </span>
                  ) : (
                    <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#f2ca50] px-1 text-[10px] font-bold text-[#241a00]">
                      {cartCount}
                    </span>
                  ))}
              </Link>

              <div className="hidden md:flex items-center gap-2 pl-2 border-l border-[#4d4635]/40">
                {isAuthenticated ? (
                  <Link
                    to="/profile"
                    className={cn(
                      "flex items-center gap-2 rounded-full border px-2.5 py-1 transition-all duration-200",
                      pathname.startsWith("/profile")
                        ? "border-[#f2ca50]/70 bg-[#d4af37]/15"
                        : "border-[#4d4635]/60 bg-[#1c1b1b] hover:border-[#f2ca50]/50"
                    )}
                  >
                    <img
                      src={profile.avatar}
                      alt={profile.displayName}
                      className="h-6 w-6 rounded-full object-cover border border-[#d4af37]/50"
                    />
                    <span className="max-w-[96px] truncate text-[12px] font-medium text-[#e5e2e1]">
                      {profile.displayName}
                    </span>
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="rounded-lg border border-[#d4af37]/40 px-3 py-1.5 text-[11px] font-semibold tracking-wider uppercase text-[#f2ca50] hover:bg-[#d4af37]/10 transition-colors"
                    >
                      Sign In
                    </Link>
                    <Link
                      to="/signup"
                      className="hidden lg:inline-flex rounded-lg bg-gradient-to-r from-[#d4af37] to-[#e8c176] px-3 py-1.5 text-[11px] font-semibold tracking-wider uppercase text-[#241a00] hover:brightness-110 transition-all"
                    >
                      Sign Up
                    </Link>
                  </>
                )}
              </div>
            </div>
          )}

          {variant === "product" && (
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                aria-label="Share"
                onClick={onShareProduct}
                className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full text-[#d4af37] hover:bg-white/5 hover:text-[#f2ca50] active:scale-95 transition-all duration-200 cursor-pointer"
              >
                <Share2 className="h-5 w-5" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                aria-label="Add to Wishlist"
                onClick={onToggleProductWishlist}
                className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full text-[#d4af37] hover:bg-white/5 hover:text-[#f2ca50] active:scale-95 transition-all duration-200 cursor-pointer"
              >
                <Heart
                  className={cn(
                    "h-5 w-5 transition-all",
                    productWishlisted && "fill-[#f2ca50] text-[#f2ca50]"
                  )}
                  strokeWidth={1.75}
                />
              </button>
              <Link
                to="/cart"
                aria-label="Shopping Bag"
                className="relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full text-[#d4af37] hover:bg-white/5 hover:text-[#f2ca50] active:scale-95 transition-all duration-200"
              >
                <ShoppingBag className="h-5 w-5" strokeWidth={1.75} />
                {cartCount > 0 && (
                  <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#f2ca50] px-1 text-[10px] font-bold text-[#241a00]">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          )}

          {variant === "task" && (
            <div className="flex items-center gap-2 min-w-9 justify-end">
              <Link
                to="/cart"
                className="hidden sm:inline-flex items-center gap-1.5 text-[12px] font-medium text-[#d0c5af] hover:text-[#f2ca50] transition-colors"
              >
                <ShoppingBag className="h-4 w-4 text-[#d4af37]" />
                <span>Bag ({cartCount})</span>
              </Link>
            </div>
          )}
        </div>
      </header>

      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        navItems={NAV_ITEMS}
        isRouteActive={isRouteActive}
        pathname={pathname}
        isAuthenticated={isAuthenticated}
        profile={profile}
        cartCount={cartCount}
        onSignOut={handleSignOut}
      />
    </>
  );
}
