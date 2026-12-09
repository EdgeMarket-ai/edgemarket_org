import { LuLandmark } from "react-icons/lu";
import ArrowLink from "@/components/common/ArrowLink";
import DashboardPanel from "@/components/common/DashboardPanel";
import { ABOUT_PREDICTION, ABOUT_PREDICTION_ICON_MAP } from "@/constants/predictionIntelligence";

/**
 * Explainer card: what Prediction Intelligence is, key capabilities, and a docs link.
 */
export default function AboutPredictionCard({ className = "" }) {
  return (
    <DashboardPanel
      titleId="about-prediction-title"
      title={ABOUT_PREDICTION.title}
      icon={<LuLandmark className="h-4 w-4 text-accentBlue" aria-hidden="true" />}
      className={className}
    >
      <p className="text-xs leading-relaxed text-textSecondary">{ABOUT_PREDICTION.description}</p>

      <ul className="mt-4 space-y-3.5">
        {ABOUT_PREDICTION.features.map((feature) => {
          const Icon = ABOUT_PREDICTION_ICON_MAP[feature.id];
          return (
            <li key={feature.id} className="flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accentBlue/10 text-accentBlue ring-1 ring-accentBlue/25">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-xs leading-snug text-textPrimary">{feature.label}</span>
            </li>
          );
        })}
      </ul>

      <ArrowLink href={ABOUT_PREDICTION.linkHref} className="mt-5 text-xs">
        {ABOUT_PREDICTION.linkLabel}
      </ArrowLink>
    </DashboardPanel>
  );
}
