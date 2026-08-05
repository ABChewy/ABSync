"use client";

import { useState } from "react";

type DropdownOption = {
  label: string;
  value: string;
};

type DropdownProps = {
  label: string;
  options: DropdownOption[];
  defaultValue?: string;
};

export function Dropdown({
  label,
  options,
  defaultValue = "All Leagues",
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(defaultValue);

  function handleSelect(value: string) {
    setSelected(value);
    setOpen(false);
  }

  const currentOption =
    options.find((option) => option.value === selected) ?? options[0];

  const buttonIcon =
    selected === "All Leagues" ? "🌐" : "🏆";

  return (
    <div className="relative mb-6">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
        {label}
      </p>

      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-[#1c1f26] px-4 py-3 shadow-md transition-all duration-200 hover:border-[#4A9EFF] hover:bg-[#232733]"
      >
        <div className="flex items-center gap-3">
          <span className="text-lg">{buttonIcon}</span>

          <span className="font-medium text-white">
            {currentOption.value}
          </span>
        </div>

        <span
          className={`text-sm text-[#4A9EFF] transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        >
          ▼
        </span>
      </button>

      {open && (
        <div className="absolute left-0 right-0 z-20 mt-2 overflow-hidden rounded-2xl border border-white/10 bg-[#181b22] shadow-xl">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => handleSelect(option.value)}
              className={`flex w-full items-center justify-between px-4 py-3 text-left transition-colors ${
                option.value === selected
                  ? "bg-[#4A9EFF]/20 text-[#4A9EFF]"
                  : "text-gray-300 hover:bg-white/5"
              }`}
            >
              <span>{option.label}</span>

              {option.value === selected && <span>✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}