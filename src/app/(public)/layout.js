import PublicShell from "@/components/layout/PublicShell";

/**
 * Route group layout wrapping all public-facing pages with Sidebar and Navbar.
 */
export default function PublicLayout({ children }) {
  return <PublicShell>{children}</PublicShell>;
}
