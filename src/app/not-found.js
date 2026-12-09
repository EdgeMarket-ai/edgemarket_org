import ComingSoon from "@/components/common/ComingSoon";
import PublicShell from "@/components/layout/PublicShell";
import { COMING_SOON } from "@/constants/comingSoon";

export const metadata = {
  title: COMING_SOON.metaTitle,
};

/**
 * App-wide 404. Any page that isn't built yet (or doesn't exist) shows the themed "coming soon"
 * screen inside the normal site shell, so the sidebar, header and footer stay available.
 */
export default function NotFound() {
  return (
    <PublicShell>
      <ComingSoon />
    </PublicShell>
  );
}
