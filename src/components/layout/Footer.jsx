"use client";

import { useState } from "react";
import Link from "next/link";
import { FaDiscord, FaPaperPlane, FaTelegramPlane } from "react-icons/fa";
import { FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import BrandLogo from "@/components/common/BrandLogo";
import {
  BRAND_CONFIG,
  FOOTER_COLUMNS,
  FOOTER_COPYRIGHT,
  FOOTER_NEWSLETTER,
  SOCIAL_LINKS,
} from "@/constants/navigation";

const SOCIAL_ICON_MAP = {
  discord: FaDiscord,
  telegram: FaTelegramPlane,
  x: FaXTwitter,
  linkedin: FaLinkedinIn,
};

/**
 * Full-width site footer with brand, link columns and newsletter signup.
 */
export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="edge-glow-line edge-glow-line-top border-t border-borderPrimary bg-bgPrimary">
      <div className="grid grid-cols-1 gap-10 px-6 py-8 sm:grid-cols-2 lg:flex lg:gap-6 lg:px-5">
        <div className="lg:w-56 lg:shrink-0 lg:pr-2">
          <BrandLogo />
          <p className="mt-4 text-xs leading-relaxed text-textSecondary">
            {BRAND_CONFIG.tagline}
          </p>
          <p className="mt-5 text-11 text-textPlaceholder">{FOOTER_COPYRIGHT}</p>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:col-span-2 sm:grid-cols-4 lg:flex-1 lg:pl-6">
          {FOOTER_COLUMNS.map((column) => (
            <nav key={column.id} aria-label={column.title}>
              <p className="font-fontPrimary text-13 font-semibold text-textPrimary">
                {column.title}
              </p>
              <ul className="mt-3 space-y-2">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs text-textSecondary transition-colors hover:text-textPrimary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="sm:col-span-2 lg:w-72 lg:shrink-0 lg:border-l lg:border-borderPrimary lg:pl-6">
          <p className="font-fontPrimary text-13 font-semibold text-textPrimary">
            {FOOTER_NEWSLETTER.title}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-textSecondary">
            {FOOTER_NEWSLETTER.description}
          </p>
          <form
            onSubmit={handleSubmit}
            className="edge-input mt-4 flex h-9 items-center rounded-lg border border-borderInput bg-bgSurface/60 pr-1 transition-shadow focus-within:border-actionPrimary"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (subscribed) setSubscribed(false);
              }}
              placeholder={FOOTER_NEWSLETTER.placeholder}
              aria-label={FOOTER_NEWSLETTER.placeholder}
              className="h-full min-w-0 flex-1 bg-transparent px-3 text-xs text-textPrimary placeholder-textPlaceholder outline-none"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="flex h-7 w-7 items-center justify-center rounded-md text-accentBlue transition-colors hover:text-accentCyan cursor-pointer"
            >
              <FaPaperPlane className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </form>
          {subscribed && (
            <p className="mt-1.5 text-11 text-badgeVerify">
              {FOOTER_NEWSLETTER.successMessage}
            </p>
          )}

          <div className="mt-4 flex items-center gap-3">
            {SOCIAL_LINKS.map((social) => {
              const Icon = SOCIAL_ICON_MAP[social.id];
              return (
                <a
                  key={social.id}
                  href={social.href}
                  aria-label={social.label}
                  className="edge-icon-btn flex h-9 w-9 items-center justify-center rounded-full border border-borderPrimary bg-bgSurface/70 text-textSecondary"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
