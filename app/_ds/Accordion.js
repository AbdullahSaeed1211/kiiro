"use client";
import React from "react";

// From the Kiiro Design System — components/overlay/Accordion.jsx.
// Styling lives in globals.css (.k-accordion-*).

const cx = (...c) => c.filter(Boolean).join(" ");

const Chevron = () => (
  <svg
    className="k-accordion-chevron"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

/** Single-open accordion. Pass items=[{question, answer}]. */
export function Accordion({ items = [], defaultOpen = 0, numbered = true, className = "" }) {
  const [open, setOpen] = React.useState(defaultOpen);
  return (
    <div className={cx(className)}>
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className={cx("k-accordion-item", isOpen && "is-open")}>
            <button
              className="k-accordion-trigger"
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
            >
              {numbered && <span className="k-accordion-index">{i + 1}</span>}
              <span style={{ flex: 1 }}>{it.question}</span>
              <Chevron />
            </button>
            {isOpen && <div className="k-accordion-content">{it.answer}</div>}
          </div>
        );
      })}
    </div>
  );
}
