"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { LuChevronDown, LuMenu } from "react-icons/lu";
import BrandLogo from "@/components/common/BrandLogo";
import Button from "@/components/common/Button";
import { HEADER_CTA, HEADER_NAV_ITEMS } from "@/constants/navigation";

/**
 * Top application navigation header with dropdown menus and Partner CTA.
 */
export default function Navbar({ onOpenMenu }) {
  const [openMenuId, setOpenMenuId] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenMenuId(null);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setOpenMenuId(null);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-borderPrimary bg-bgPrimary/90 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-0">
        <div className="flex h-full items-center gap-3 lg:w-64 lg:shrink-0 lg:border-r lg:border-borderPrimary lg:px-4">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-borderInput bg-bgSurface text-textPrimary lg:hidden"
          >
            <LuMenu className="h-5 w-5" aria-hidden="true" />
          </button>
          <BrandLogo showDomain={false} className="lg:hidden" />
          <BrandLogo className="max-lg:hidden" />
        </div>

        <nav
          ref={navRef}
          aria-label="Top header navigation"
          className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-center lg:gap-7"
        >
          {HEADER_NAV_ITEMS.map((group) => {
            const isOpen = openMenuId === group.id;
            return (
              <div key={group.id} className="relative">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setOpenMenuId((prev) => (prev === group.id ? null : group.id))
                  }
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-13 font-medium transition-colors cursor-pointer ${
                    isOpen
                      ? "bg-bgSurface text-textPrimary"
                      : "text-textSecondary hover:text-textPrimary"
                  }`}
                >
                  <span>{group.label}</span>
                  <LuChevronDown
                    aria-hidden="true"
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="absolute left-0 top-full mt-2 w-56 rounded-xl border border-borderPrimary bg-bgSecondary p-1.5 shadow-xl">
                    {group.items.map((subItem) => (
                      <Link
                        key={subItem.label}
                        href={subItem.href}
                        onClick={() => setOpenMenuId(null)}
                        className="block rounded-lg px-3 py-2 text-13 text-textSecondary transition-colors hover:bg-bgActive hover:text-textPrimary"
                      >
                        {subItem.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="hidden items-center md:flex lg:pr-10">
          <Button
            variant="primary"
            size="sm"
            href={HEADER_CTA.href}
            className="h-9 px-4 text-13 font-semibold"
          >
            {HEADER_CTA.label}
          </Button>
        </div>
      </div>
    </header>
  );
}
