"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaDiscord,
  FaGlobeAmericas,
  FaPaperPlane,
  FaTelegramPlane,
} from "react-icons/fa";
import { FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { HiHome, HiSparkles } from "react-icons/hi2";
import {
  LuArrowRight,
  LuBrain,
  LuHouse,
  LuSlidersVertical,
  LuSun,
  LuTrendingUp,
  LuUsers,
  LuX,
} from "react-icons/lu";
import {
  TbCircleX,
  TbCube,
  TbRadar2,
  TbShieldSearch,
  TbSquareChevronRight,
} from "react-icons/tb";
import Badge from "@/components/common/Badge";
import BrandLogo from "@/components/common/BrandLogo";
import Button from "@/components/common/Button";
import Input from "@/components/common/Input";
import { useTheme } from "@/components/providers/ThemeProvider";
import {
  HEADER_CTA,
  SIDEBAR_API_CARD,
  SIDEBAR_NAV_ITEMS,
  SIDEBAR_NEWSLETTER,
  SOCIAL_LINKS,
} from "@/constants/navigation";

const NAV_ICON_MAP = {
  home: LuHouse,
  overview: TbRadar2,
  "prediction-intelligence": TbShieldSearch,
  "truth-validation": TbCube,
  "social-intelligence": LuUsers,
  "trending-markets": LuTrendingUp,
  "global-sentiment": FaGlobeAmericas,
  "intelligence-rankings": LuSlidersVertical,
  "ai-insights": LuBrain,
  "historical-intelligence": TbSquareChevronRight,
  "data-api": TbCircleX,
};

const SOCIAL_ICON_MAP = {
  discord: FaDiscord,
  telegram: FaTelegramPlane,
  x: FaXTwitter,
  linkedin: FaLinkedinIn,
};

/**
 * Persistent left navigation sidebar with EdgeMarket brand, icons, API promo, newsletter, and theme switcher.
 */
export default function Sidebar({ isOpen = false, onClose }) {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <>
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-backdrop lg:hidden"
        />
      )}

      <aside
        aria-label="Primary sidebar navigation"
        className={`fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col border-r border-borderPrimary bg-bgSecondary transition-transform duration-200 lg:sticky lg:top-16 lg:z-auto lg:h-[calc(100dvh-4rem)] lg:translate-x-0 lg:self-start lg:border-r-0 lg:bg-bgPrimary ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-4 pt-5 pb-4 lg:hidden">
          <BrandLogo onClick={onClose} />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-borderPrimary text-textSecondary hover:text-textPrimary lg:hidden"
          >
            <LuX className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3 pb-4 edge-scrollbar-hidden lg:pt-5">
          <nav className="space-y-1">
            {SIDEBAR_NAV_ITEMS.map((item) => {
              const isActive =
                pathname === item.href || (item.href !== "/" && pathname.startsWith(`${item.href}/`));
              const IconComponent =
                isActive && item.id === "home"
                  ? HiHome
                  : NAV_ICON_MAP[item.id] || LuHouse;

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={onClose}
                  className={`flex items-center justify-between rounded-lg border border-transparent px-3 py-2 text-13 font-medium transition-colors ${
                    isActive
                      ? "edge-nav-active text-textPrimary"
                      : "text-textSecondary hover:bg-accentBlue/10 hover:text-textPrimary"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <IconComponent
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 ${
                        isActive ? "text-textPrimary" : "text-textSecondary"
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </span>

                  {item.badge && <Badge variant="blue">{item.badge}</Badge>}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 rounded-xl border border-borderPrimary bg-bgSurface/70 p-3.5">
            <p className="font-fontPrimary text-13 font-semibold text-textPrimary">
              {SIDEBAR_API_CARD.title}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-textSecondary">
              {SIDEBAR_API_CARD.description}
            </p>
            <Link
              href={SIDEBAR_API_CARD.href}
              onClick={onClose}
              className="mt-2.5 inline-flex items-center justify-between gap-2 text-xs font-medium text-accentBlue transition-colors hover:text-accentCyan"
            >
              <span>{SIDEBAR_API_CARD.ctaLabel}</span>
              <LuArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-3 rounded-xl border border-borderPrimary bg-bgSurface/70 p-3.5">
            <p className="font-fontPrimary text-13 font-semibold text-textPrimary">
              {SIDEBAR_NEWSLETTER.title}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-textSecondary">
              {SIDEBAR_NEWSLETTER.description}
            </p>
            <form
              onSubmit={handleSubscribe}
              className="mt-3 flex items-center gap-1.5"
            >
              <Input
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder={SIDEBAR_NEWSLETTER.placeholder}
                aria-label={SIDEBAR_NEWSLETTER.placeholder}
                className="h-8 px-2.5 py-1 text-xs"
                required
              />
              <Button
                type="submit"
                variant="primary"
                size="sm"
                aria-label="Subscribe to newsletter"
                className="h-8 w-8 shrink-0 px-0"
              >
                <FaPaperPlane className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </form>
            {subscribed && (
              <p className="mt-1.5 text-11 text-badgeVerify">
                {SIDEBAR_NEWSLETTER.successMessage}
              </p>
            )}
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 px-1">
            {SOCIAL_LINKS.map((social) => {
              const SocialIcon = SOCIAL_ICON_MAP[social.id];
              return (
                <a
                  key={social.id}
                  href={social.href}
                  aria-label={social.label}
                  title={social.label}
                  className="edge-icon-btn flex h-9 w-9 items-center justify-center rounded-full border border-borderPrimary bg-bgSurface/70 text-textSecondary"
                >
                  {SocialIcon ? (
                    <SocialIcon className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    social.shortLabel
                  )}
                </a>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="Color theme switch"
            className="mt-3 grid grid-cols-2 gap-1 rounded-lg border border-borderPrimary bg-bgPrimary p-1"
          >
            {["dark", "light"].map((mode) => {
              const active = theme === mode;
              const isDarkBtn = mode === "dark";
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setTheme(mode)}
                  aria-pressed={active}
                  className={`flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium capitalize transition-colors cursor-pointer ${
                    active
                      ? "edge-nav-active border border-transparent text-textPrimary"
                      : "border border-transparent text-textSecondary hover:text-textPrimary"
                  }`}
                >
                  {isDarkBtn ? (
                    <HiSparkles
                      className={`h-3.5 w-3.5 ${
                        active ? "text-accentBlue" : "text-textSecondary"
                      }`}
                      aria-hidden="true"
                    />
                  ) : (
                    <LuSun
                      className={`h-3.5 w-3.5 ${
                        active ? "text-accentGold" : "text-textSecondary"
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  <span>{mode}</span>
                </button>
              );
            })}
          </div>

          {/* Mobile only: the header hides its Partner CTA below md, so surface it here. */}
          <Button
            variant="primary"
            size="md"
            href={HEADER_CTA.href}
            onClick={onClose}
            className="mt-3 w-full font-semibold md:hidden"
          >
            {HEADER_CTA.label}
          </Button>
        </div>
      </aside>
    </>
  );
}
