"use client";

import { useState } from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";
import PageWrapper from "./PageWrapper";
import Sidebar from "./Sidebar";

/**
 * Public website application shell: sidebar + navbar + page canvas, with a full-width footer below.
 */
export default function PublicShell({ children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <PageWrapper>
      <Navbar onOpenMenu={() => setMobileMenuOpen(true)} />
      <div className="flex flex-1">
        <Sidebar
          isOpen={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
        />

        <div className="flex min-w-0 flex-1 flex-col lg:border-l lg:border-borderPrimary">
          <main className="flex-1">{children}</main>
        </div>
      </div>
      <Footer />
    </PageWrapper>
  );
}
