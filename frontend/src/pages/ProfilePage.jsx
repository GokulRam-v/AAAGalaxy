import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Award,
  ChevronRight,
  Heart,
  HelpCircle,
  LogIn,
  MessageSquare,
  Pencil,
  ReceiptText,
  UserPlus,
} from "lucide-react";
import { AppHeader } from "@/components/layout/app-header";
import { AppFooter } from "@/components/layout/app-footer";
import { useStore } from "@/context/store-context";
import { LuxuryFadeIn } from "@/components/motion/luxury-motion";

/**
 * Member Profile hub displaying avatar, tier, points, saved details, and quick menu links.
 */
export default function ProfilePage() {
  const navigate = useNavigate();
  const {
    isAuthenticated,
    profile,
    points,
    wishlistProducts,
    signOut,
  } = useStore();

  const handleLogOut = async () => {
    await signOut();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#131313] text-[#e5e2e1] flex flex-col">
      <AppHeader variant="storefront" showSearch={true} />

      <main className="mx-auto flex-1 w-full max-w-md sm:max-w-xl md:max-w-4xl lg:max-w-5xl px-4 sm:px-6 lg:px-8 pt-6 pb-16">
        {!isAuthenticated ? (
          <LuxuryFadeIn className="mx-auto mt-6 max-w-md sm:max-w-lg rounded-2xl border border-[#4d4635]/60 bg-[#1c1b1b] p-6 sm:p-8 text-center space-y-5">
            <div className="mx-auto h-16 w-16 rounded-full bg-gradient-to-br from-[#f2ca50] via-[#d4af37] to-[#5d4200] p-0.5 shadow-lg">
              <img
                src="/images/logo-a.png"
                alt="AAA Galaxy Crest"
                className="h-full w-full rounded-full bg-[#0e0e0e] object-cover"
              />
            </div>

            <div className="space-y-1.5">
              <span className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#f2ca50]">
                ROYAL MEMBER PORTAL
              </span>
              <h1 className="font-serif text-[28px] leading-[36px] font-medium text-[#e5e2e1]">
                Sign In to Your Atelier
              </h1>
              <p className="text-[13px] leading-[20px] text-[#d0c5af]">
                Access your saved wishlist, order tracking, and 10-stamp loyalty
                privileges.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <Link
                to="/login?next=/profile"
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#f2ca50] via-[#d4af37] to-[#c9a45c] px-6 py-3.5 text-[13px] font-semibold tracking-[0.08em] uppercase text-[#241a00] shadow-lg hover:brightness-110 active:scale-95 transition-all"
              >
                <LogIn className="h-4 w-4" />
                <span>SIGN IN</span>
              </Link>
              <Link
                to="/signup?next=/profile"
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#d4af37]/40 bg-[#131313] px-6 py-3.5 text-[13px] font-semibold tracking-[0.08em] uppercase text-[#f2ca50] hover:border-[#f2ca50] hover:bg-[#d4af37]/10 active:scale-95 transition-all"
              >
                <UserPlus className="h-4 w-4" />
                <span>CREATE ACCOUNT</span>
              </Link>
            </div>

            <div className="pt-2 border-t border-[#4d4635]/40">
              <Link
                to="/"
                className="text-[12px] text-[#d0c5af] hover:text-[#f2ca50] underline underline-offset-4 transition-colors"
              >
                Continue Exploring Storefront
              </Link>
            </div>
          </LuxuryFadeIn>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:items-start">
            {/* Profile Hero Column */}
            <LuxuryFadeIn className="md:col-span-5 rounded-2xl border border-[#4d4635]/45 bg-[#1c1b1b] p-6 flex flex-col items-center text-center">
              <div className="w-full flex items-center justify-between mb-1">
                <span className="text-[11px] font-medium tracking-widest uppercase text-[#99907c]">
                  {profile.memberId}
                </span>
                <Link
                  to="/profile/edit"
                  aria-label="Edit Profile"
                  className="rounded-full p-2 text-[#f2ca50] hover:bg-[#2a2a2a] active:scale-95 transition-all duration-200"
                >
                  <Pencil className="h-5 w-5" strokeWidth={1.75} />
                </Link>
              </div>

              <div className="relative mb-4">
                <div className="h-24 w-24 rounded-full bg-gradient-to-br from-[#f2ca50] via-[#d4af37] to-[#5d4200] p-0.5 shadow-lg">
                  <img
                    src={profile.avatar}
                    alt={profile.displayName}
                    className="h-full w-full rounded-full bg-[#201f1f] object-cover"
                  />
                </div>
              </div>

              <h1 className="font-serif text-[28px] leading-[36px] font-medium tracking-[-0.01em] text-[#e5e2e1] mb-1">
                {profile.displayName}
              </h1>

              <div className="mb-1 inline-flex items-center gap-1.5 text-[13px] leading-[16px] font-semibold tracking-[0.08em] text-[#f2ca50]">
                <Award className="h-4 w-4 shrink-0" strokeWidth={2} />
                <span>{profile.tier}</span>
              </div>

              <p className="text-[12px] leading-[18px] tracking-[0.02em] text-[#d0c5af]">
                {points.toLocaleString("en-IN")} Points
              </p>

              <div className="mt-5 w-full space-y-1.5 border-t border-[#4d4635]/40 pt-4 text-left text-[12px] text-[#d0c5af]">
                <p className="truncate">
                  <span className="text-[#99907c]">Email:</span> {profile.email}
                </p>
                <p className="truncate">
                  <span className="text-[#99907c]">Phone:</span> {profile.phone}
                </p>
                <p className="line-clamp-2">
                  <span className="text-[#99907c]">Delivery:</span>{" "}
                  {[profile.shippingAddressLine, profile.shippingCityPin]
                    .filter(Boolean)
                    .join(", ") || "Not added yet"}
                </p>
              </div>

              <button
                type="button"
                onClick={handleLogOut}
                className="mt-5 w-full rounded-lg border border-[#4d4635] bg-[#131313] px-6 py-3 text-[13px] leading-[16px] font-semibold tracking-[0.08em] text-[#e5e2e1] hover:border-[#f2ca50] hover:text-[#f2ca50] active:scale-95 transition-all duration-200 cursor-pointer"
              >
                Log Out
              </button>
            </LuxuryFadeIn>

            {/* Account Menu Column */}
            <section className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-3">
              <Link
                to="/orders"
                className="group flex items-center justify-between rounded-lg border border-[#4d4635]/40 bg-[#1c1b1b] px-4 py-4 transition-all duration-200 hover:border-[#f2ca50]/60 hover:bg-[#201f1f] active:scale-[0.99]"
              >
                <div className="flex items-center gap-4">
                  <ReceiptText
                    className="h-5 w-5 text-[#f2ca50]"
                    strokeWidth={1.75}
                  />
                  <span className="text-[14px] leading-[20px] text-[#e5e2e1]">
                    Order History
                  </span>
                </div>
                <ChevronRight className="h-5 w-5 text-[#d0c5af] group-hover:text-[#f2ca50] transition-colors" />
              </Link>

              <Link
                to="/wishlist"
                className="group flex items-center justify-between rounded-lg border border-[#4d4635]/40 bg-[#1c1b1b] px-4 py-4 transition-all duration-200 hover:border-[#f2ca50]/60 hover:bg-[#201f1f] active:scale-[0.99]"
              >
                <div className="flex items-center gap-4">
                  <Heart className="h-5 w-5 text-[#f2ca50]" strokeWidth={1.75} />
                  <span className="text-[14px] leading-[20px] text-[#e5e2e1]">
                    Wishlist
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full border border-[#4d4635]/50 bg-[#2a2a2a] px-2 py-0.5 text-[11px] font-medium text-[#d0c5af]">
                    {wishlistProducts.length}
                  </span>
                  <ChevronRight className="h-5 w-5 text-[#d0c5af] group-hover:text-[#f2ca50] transition-colors" />
                </div>
              </Link>

              <Link
                to="/profile/edit"
                className="group flex items-center justify-between rounded-lg border border-[#4d4635]/40 bg-[#1c1b1b] px-4 py-4 transition-all duration-200 hover:border-[#f2ca50]/60 hover:bg-[#201f1f] active:scale-[0.99]"
              >
                <div className="flex items-center gap-4">
                  <Pencil className="h-5 w-5 text-[#f2ca50]" strokeWidth={1.75} />
                  <span className="text-[14px] leading-[20px] text-[#e5e2e1]">
                    Edit Profile
                  </span>
                </div>
                <ChevronRight className="h-5 w-5 text-[#d0c5af] group-hover:text-[#f2ca50] transition-colors" />
              </Link>

              <Link
                to="/loyalty"
                className="group flex items-center justify-between rounded-lg border border-[#4d4635]/40 bg-[#1c1b1b] px-4 py-4 transition-all duration-200 hover:border-[#f2ca50]/60 hover:bg-[#201f1f] active:scale-[0.99]"
              >
                <div className="flex items-center gap-4">
                  <Award className="h-5 w-5 text-[#f2ca50]" strokeWidth={1.75} />
                  <span className="text-[14px] leading-[20px] text-[#e5e2e1]">
                    Loyalty &amp; Rewards
                  </span>
                </div>
                <ChevronRight className="h-5 w-5 text-[#d0c5af] group-hover:text-[#f2ca50] transition-colors" />
              </Link>

              <Link
                to="/support"
                className="group flex items-center justify-between rounded-lg border border-[#4d4635]/40 bg-[#1c1b1b] px-4 py-4 transition-all duration-200 hover:border-[#f2ca50]/60 hover:bg-[#201f1f] active:scale-[0.99]"
              >
                <div className="flex items-center gap-4">
                  <HelpCircle
                    className="h-5 w-5 text-[#f2ca50]"
                    strokeWidth={1.75}
                  />
                  <span className="text-[14px] leading-[20px] text-[#e5e2e1]">
                    Help &amp; Support
                  </span>
                </div>
                <ChevronRight className="h-5 w-5 text-[#d0c5af] group-hover:text-[#f2ca50] transition-colors" />
              </Link>

              <Link
                to="/contact"
                className="group flex items-center justify-between rounded-lg border border-[#4d4635]/40 bg-[#1c1b1b] px-4 py-4 transition-all duration-200 hover:border-[#f2ca50]/60 hover:bg-[#201f1f] active:scale-[0.99]"
              >
                <div className="flex items-center gap-4">
                  <MessageSquare
                    className="h-5 w-5 text-[#f2ca50]"
                    strokeWidth={1.75}
                  />
                  <span className="text-[14px] leading-[20px] text-[#e5e2e1]">
                    Contact &amp; Socials
                  </span>
                </div>
                <ChevronRight className="h-5 w-5 text-[#d0c5af] group-hover:text-[#f2ca50] transition-colors" />
              </Link>
            </section>
          </div>
        )}
      </main>

      <AppFooter />
    </div>
  );
}
