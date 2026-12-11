import ArrowLink from "@/components/common/ArrowLink";
import DashboardPanel from "@/components/common/DashboardPanel";
import Illustration from "@/components/common/Illustration";
import { ABOUT_PREDICTION, ABOUT_PREDICTION_ILLUSTRATIONS } from "@/constants/predictionIntelligence";

/**
 * Explainer card: what Prediction Intelligence is, key capabilities, and a docs link.
 */
export default function AboutPredictionCard({ className = "" }) {
  return (
    <DashboardPanel
      titleId="about-prediction-title"
      title={ABOUT_PREDICTION.title}
      icon={<Illustration name="landmark" size={32} className="-my-2 -ml-1 h-8 w-8" />}
      className={className}
    >
      <p className="text-xs leading-relaxed text-textSecondary">{ABOUT_PREDICTION.description}</p>

      <ul className="mt-4 space-y-3.5">
        {ABOUT_PREDICTION.features.map((feature) => {
          return (
            <li key={feature.id} className="flex items-center gap-3">
              <Illustration
                name={ABOUT_PREDICTION_ILLUSTRATIONS[feature.id]}
                size={44}
                className="-m-1.5 h-11 w-11"
              />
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
