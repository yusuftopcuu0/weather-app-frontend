import React, { useState, type FormEvent } from "react";

import type { SupportedUnits } from "../types/weather";

interface SearchFormProps {
  defaultCity: string;
  defaultUnits: SupportedUnits;
  onSubmit: (payload: { city: string; units: SupportedUnits }) => void;
}

const unitsOptions: Array<{ label: string; value: SupportedUnits }> = [
  { label: "Metric (°C)", value: "metric" },
  { label: "Imperial (°F)", value: "imperial" },
  { label: "Standard (K)", value: "standard" },
];

export const SearchForm = ({
  defaultCity,
  defaultUnits,
  onSubmit,
}: SearchFormProps) => {
  const [city, setCity] = useState(defaultCity);
  const [units, setUnits] = useState<SupportedUnits>(defaultUnits);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit({ city: city.trim() || defaultCity, units });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 rounded-3xl bg-white/10 p-6 backdrop-blur"
    >
      <div>
        <label
          htmlFor="city"
          className="text-sm uppercase tracking-wide text-white/80"
        >
          Cıty
        </label>
        <input
          id="city"
          type="text"
          placeholder="Istanbul, Munich ..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="mt-2 w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 focus:border-white/60 focus:outline-none"
        />
      </div>

      <div className="flex gap-2">
        {unitsOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => setUnits(option.value)}
            className={`flex-1 rounded-2xl px-4 py-3 text-sm font-medium transition ${
              units === option.value
                ? "bg-white text-slate-900 shadow-lg shadow-white/30"
                : "bg-white/5 text-white/70 hover:bg-white/15"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      <button
        type="submit"
        className="rounded-2xl bg-accent px-4 py-3 text-base font-semibold text-white shadow-lg shadow-accent/50 transition hover:bg-orange-500"
      >
        Get Weather
      </button>
    </form>
  );
};
