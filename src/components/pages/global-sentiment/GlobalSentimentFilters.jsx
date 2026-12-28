"use client";

import { useEffect, useState } from "react";
import { LuCalendar, LuCheck, LuChevronDown } from "react-icons/lu";
import { DEFAULT_DATES, DEFAULT_TIME_RANGE, SENTIMENT_FILTERS, TIME_RANGES } from "@/constants/globalSentiment";
import { Icon } from "./icons";
import { PANEL_CLASS } from "./Panel";

function Dropdown({ label, icon, open, onToggle, children }) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <button type="button" onClick={onToggle} aria-expanded={open} className={`${PANEL_CLASS} flex items-center gap-3 px-3 py-2 text-xs text-white`}>
        {icon}
        <span className="truncate">{label}</span>
        <LuChevronDown aria-hidden="true" className={`ml-auto h-4 w-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className={`${PANEL_CLASS} flex-1 p-3`}>{children}</div>}
    </div>
  );
}

function CheckList({ filter, selected, onChange }) {
  const [all, ...rest] = filter.options.map((o) => o.label);
  const toggle = (label) => {
    if (label === all) return onChange([all]);
    const current = selected.filter((s) => s !== all);
    const next = current.includes(label) ? current.filter((s) => s !== label) : [...current, label];
    onChange(next.length && next.length < rest.length ? next : [all]);
  };

  return (
    <>
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs font-bold text-white">{filter.title}</p>
          <p className="text-[11px] text-[#9fb3d9]">{filter.hint}</p>
        </div>
        <button type="button" onClick={() => onChange([all])} className="shrink-0 text-[11px] text-[#38bdf8]">Select All</button>
      </div>
      <ul className="mt-2 space-y-0.5">
        {filter.options.map((o, i) => {
          const checked = selected.includes(o.label);
          const showBox = i === 0 || !o.icon;
          return (
            <li key={o.label}>
              <label className={`flex cursor-pointer items-center gap-3 rounded px-2 py-1 text-[11px] text-white focus-within:ring-1 focus-within:ring-[#38bdf8] ${checked ? "bg-[#10348a]" : "hover:bg-white/5"}`}>
                <input type="checkbox" className="sr-only" checked={checked} onChange={() => toggle(o.label)} />
                {showBox ? (
                  <span className={`grid h-3.5 w-3.5 shrink-0 place-items-center rounded-sm border ${checked ? "border-[#1d7bff] bg-[#1d7bff]" : "border-[#9fb3d9]"}`}>
                    {checked && <LuCheck aria-hidden="true" className="h-3 w-3" />}
                  </span>
                ) : (
                  <span style={{ color: o.color }}><Icon name={o.icon} className="h-3.5 w-3.5 shrink-0" /></span>
                )}
                <span className="truncate">{o.label}</span>
              </label>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default function GlobalSentimentFilters() {
  const [open, setOpen] = useState(false);
  // Panels start open on desktop (as in the design) and closed on smaller screens
  useEffect(() => setOpen(window.matchMedia("(min-width: 1024px)").matches), []);
  const [selected, setSelected] = useState(() =>
    Object.fromEntries(SENTIMENT_FILTERS.map((f) => [f.key, [f.options[0].label]]))
  );
  const [range, setRange] = useState(DEFAULT_TIME_RANGE);
  const [dates, setDates] = useState(DEFAULT_DATES);
  const toggle = () => setOpen((v) => !v);

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {SENTIMENT_FILTERS.map((f) => {
        const value = selected[f.key];
        return (
          <Dropdown
            key={f.key}
            open={open}
            onToggle={toggle}
            icon={<Icon name={f.icon} className="h-4 w-4 shrink-0" />}
            label={value.length === 1 ? value[0] : `${value.length} selected`}
          >
            <CheckList filter={f} selected={value} onChange={(v) => setSelected((s) => ({ ...s, [f.key]: v }))} />
          </Dropdown>
        );
      })}

      <Dropdown open={open} onToggle={toggle} label={range} icon={<LuCalendar aria-hidden="true" className="h-4 w-4 shrink-0" />}>
        <p className="text-xs font-bold text-white">Time Range</p>
        <p className="text-[11px] text-[#9fb3d9]">Select period</p>
        <ul className="mt-2 space-y-0.5">
          {TIME_RANGES.map((r) => (
            <li key={r}>
              <label className={`flex cursor-pointer items-center gap-3 rounded px-2 py-1 text-[11px] text-white ${range === r ? "bg-[#10348a]" : "hover:bg-white/5"}`}>
                <input type="radio" name="gs-range" className="h-3.5 w-3.5 accent-[#1d7bff]" checked={range === r} onChange={() => setRange(r)} />
                {r}
              </label>
            </li>
          ))}
        </ul>
        <div className="mt-2 grid grid-cols-1 gap-2 2xl:grid-cols-2">
          {["from", "to"].map((key) => (
            <label key={key} className="text-[11px] capitalize text-[#9fb3d9]">
              {key}
              <input
                type="date"
                value={dates[key]}
                onChange={(e) => {
                  setDates((d) => ({ ...d, [key]: e.target.value }));
                  setRange("Custom Range");
                }}
                className="mt-1 w-full rounded-md border border-[#1c4f9c] bg-transparent px-2 py-1 text-[11px] text-white [color-scheme:dark]"
              />
            </label>
          ))}
        </div>
      </Dropdown>
    </div>
  );
}
