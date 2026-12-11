"use client";

import { useEffect, useId, useRef, useState } from "react";
import { LuCheck, LuChevronDown } from "react-icons/lu";

const ALIGN_CLASSES = {
  left: "left-0",
  right: "right-0",
};

/** Button and option sizing: "md" for filter rows, "lg" for a standalone picker. */
const SIZE_CLASSES = {
  md: { button: "h-10 rounded-lg pr-3 pl-3.5 text-13", option: "text-13" },
  lg: { button: "h-12 rounded-xl px-4 text-sm sm:text-base", option: "text-sm" },
};

/**
 * Styled select replacement: a button that opens a themed option list with a check beside the selected
 * option (use the native `Select` where the OS picker is fine). Controlled via `value` / `onChange`.
 *
 * Keyboard: ArrowDown / ArrowUp / Enter / Space open it; ArrowUp / ArrowDown / Home / End move;
 * Enter / Space choose; Escape closes and returns focus to the button; Tab closes.
 *
 * options: [{ value, label }]
 * align:   which edge the menu lines up with ("left" | "right") — use "right" for a dropdown at the
 *          right edge of a row so the menu doesn't run off screen.
 * size:    "md" (default) or "lg".
 * icon:    optional icon component shown before the selected label.
 */
export default function Dropdown({
  options = [],
  value,
  onChange,
  ariaLabel,
  align = "left",
  size = "md",
  icon: Icon,
  className = "",
}) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const listRef = useRef(null);
  const listId = useId();

  const selectedIndex = Math.max(0, options.findIndex((option) => option.value === value));
  const selected = options[selectedIndex];
  const sizes = SIZE_CLASSES[size] || SIZE_CLASSES.md;

  useEffect(() => {
    if (!open) return undefined;
    listRef.current?.focus();
    const handlePointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [open]);

  const openList = () => {
    setActiveIndex(selectedIndex);
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    buttonRef.current?.focus();
  };

  const choose = (index) => {
    onChange?.(options[index].value);
    close();
  };

  const handleButtonKeyDown = (event) => {
    if (["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) {
      event.preventDefault();
      openList();
    }
  };

  const handleListKeyDown = (event) => {
    const last = options.length - 1;
    const moves = {
      ArrowDown: () => setActiveIndex((index) => Math.min(last, index + 1)),
      ArrowUp: () => setActiveIndex((index) => Math.max(0, index - 1)),
      Home: () => setActiveIndex(0),
      End: () => setActiveIndex(last),
      Enter: () => choose(activeIndex),
      " ": () => choose(activeIndex),
      Escape: close,
    };

    if (event.key === "Tab") {
      setOpen(false);
      return;
    }
    if (moves[event.key]) {
      event.preventDefault();
      moves[event.key]();
    }
  };

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={handleButtonKeyDown}
        className={`flex w-full cursor-pointer items-center justify-between gap-3 border bg-bgSurface text-textPrimary outline-none transition-colors hover:border-borderAccent focus-visible:border-actionPrimary ${sizes.button} ${
          open ? "border-actionPrimary" : "border-borderInput"
        }`}
      >
        <span className="flex min-w-0 items-center gap-3">
          {Icon && <Icon className="h-5 w-5 shrink-0 text-accentBlue" aria-hidden="true" />}
          <span className="truncate">
            {ariaLabel && <span className="sr-only">{ariaLabel}: </span>}
            {selected?.label}
          </span>
        </span>
        <LuChevronDown
          className={`h-4 w-4 shrink-0 text-textSecondary transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          tabIndex={-1}
          aria-label={ariaLabel}
          aria-activedescendant={`${listId}-${activeIndex}`}
          onKeyDown={handleListKeyDown}
          className={`absolute top-full z-30 mt-2 w-max min-w-full rounded-xl border border-borderInput bg-bgSecondary p-1.5 shadow-xl shadow-black/40 outline-none ${
            ALIGN_CLASSES[align] || ALIGN_CLASSES.left
          }`}
        >
          {options.map((option, index) => {
            const isSelected = index === selectedIndex;
            const isActive = index === activeIndex;
            return (
              <li
                key={option.value}
                id={`${listId}-${index}`}
                role="option"
                aria-selected={isSelected}
                onClick={() => choose(index)}
                onMouseEnter={() => setActiveIndex(index)}
                className={`flex cursor-pointer items-center justify-between gap-6 rounded-lg px-3 py-2 whitespace-nowrap transition-colors ${sizes.option} ${
                  isActive ? "bg-bgActive" : ""
                } ${isSelected ? "text-textPrimary" : "text-textSecondary"}`}
              >
                <span>{option.label}</span>
                <LuCheck
                  className={`h-4 w-4 shrink-0 text-accentBlue ${isSelected ? "" : "invisible"}`}
                  aria-hidden="true"
                />
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
