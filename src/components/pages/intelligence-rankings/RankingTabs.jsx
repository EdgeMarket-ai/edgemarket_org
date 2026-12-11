"use client";

import { useRef } from "react";

/** Phones get equal-width columns (long labels wrap); from sm the pills size to their labels. */
const MOBILE_COLUMNS = {
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
};

/**
 * Pill tab group that switches between leaderboards (automatic activation: arrow keys, Home and End
 * move to and select a tab). Pair each tab with a panel via `idPrefix`: tab `${idPrefix}-tab-${id}`
 * controls panel `${idPrefix}-panel`.
 *
 * tabs: [{ id, label }]
 */
export default function RankingTabs({ tabs = [], value, onChange, idPrefix, ariaLabel, className = "" }) {
  const tabRefs = useRef({});

  const select = (index) => {
    const tab = tabs[(index + tabs.length) % tabs.length];
    onChange?.(tab.id);
    tabRefs.current[tab.id]?.focus();
  };

  const handleKeyDown = (event, index) => {
    const moves = {
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: tabs.length - 1,
    };
    if (event.key in moves) {
      event.preventDefault();
      select(moves[event.key]);
    }
  };

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`grid gap-1 rounded-xl border border-borderPrimary bg-bgSurface/50 p-1 sm:inline-flex sm:max-w-full sm:gap-0 ${
        MOBILE_COLUMNS[tabs.length] || MOBILE_COLUMNS[3]
      } ${className}`}
    >
      {tabs.map((tab, index) => {
        const active = tab.id === value;
        return (
          <button
            key={tab.id}
            ref={(node) => {
              tabRefs.current[tab.id] = node;
            }}
            id={`${idPrefix}-tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={active}
            aria-controls={`${idPrefix}-panel`}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange?.(tab.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={`min-h-9 cursor-pointer rounded-lg px-2 py-1.5 text-center text-13 leading-tight font-medium transition-colors sm:h-10 sm:shrink-0 sm:px-6 sm:text-sm sm:whitespace-nowrap ${
              active
                ? "bg-actionPrimary text-textOnAction shadow-lg shadow-actionPrimary/30"
                : "text-textSecondary hover:text-textPrimary"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
