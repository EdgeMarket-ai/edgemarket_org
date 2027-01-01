"use client";

import { useRef } from "react";
import { LuSquareCheck, LuTarget, LuUsers } from "react-icons/lu";

const TAB_ICONS = {
  target: LuTarget,
  checkSquare: LuSquareCheck,
  users: LuUsers,
};

/**
 * Full-width 3-tab selector for Forecasters, Validators, and Community Contributors.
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
      className={`grid grid-cols-1 gap-1.5 rounded-xl border border-borderPrimary bg-bgSurface/60 p-1 sm:grid-cols-3 ${className}`}
    >
      {tabs.map((tab, index) => {
        const active = tab.id === value;
        const Icon = TAB_ICONS[tab.icon] || LuTarget;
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
            className={`flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg px-4 text-xs font-semibold transition-colors sm:text-sm ${
              active
                ? "bg-actionPrimary text-textOnAction shadow-lg shadow-actionPrimary/30"
                : "text-textSecondary hover:text-textPrimary"
            }`}
          >
            <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span className="truncate">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
