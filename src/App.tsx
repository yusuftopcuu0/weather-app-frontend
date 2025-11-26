import React from "react";
import { useMemo } from "react";

import { SearchForm } from "./components/SearchForm";
import { WeatherCard } from "./components/WeatherCard";
import { useWeather } from "./hooks/useWeather";

const DEFAULT_QUERY = {
  city: "İstanbul",
  units: "metric" as const,
  lang: "eng",
};

function App() {
  const { data, status, error, refetch, query, updatedAt } =
    useWeather(DEFAULT_QUERY);

  const isLoading = status === "loading" && !data;

  const heroSubtitle = useMemo(() => {
    if (status === "error" && error) return `Error: ${error}`;
    if (status === "loading") return "Loading...";
    if (data) return `Last updated at ${updatedAt}`;
    return "Search for your favorite cities' weather.";
  }, [data, status, error]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 text-white">
      <div className="mx-auto max-w-5xl px-4 py-12 lg:px-0">
        <header className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.5em] text-white/60">
            Skylıne
          </p>
          <h1 className="mt-3 text-4xl font-semibold text-white md:text-5xl">
            Modern Weather App
          </h1>
          <p className="mt-3 text-lg text-white/70">{heroSubtitle}</p>
        </header>

        <div className="grid gap-8 lg:grid-cols-[2fr,1fr]">
          <div className="space-y-6">
            {isLoading && (
              <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center text-white/70">
                Loading weather forecast...
              </div>
            )}
            {!isLoading && data && (
              <WeatherCard data={data} updatedAt={updatedAt} />
            )}
            {!isLoading && status === "error" && (
              <div className="rounded-3xl border border-red-500/20 bg-red-500/10 p-6 text-sm text-red-100">
                {error}
              </div>
            )}
            {!isLoading && !data && status === "idle" && (
              <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center text-white/70">
                Start by searching for a city.
              </div>
            )}
          </div>

          <aside>
            <SearchForm
              defaultCity={query.city}
              defaultUnits={query.units}
              onSubmit={({ city, units }) =>
                refetch({ city, units, lang: query.lang })
              }
            />
            <div className="mt-6 rounded-3xl bg-white/5 p-4 text-sm text-white/70">
              <p className="font-semibold text-white">Tip</p>
              <p className="mt-1">
                You can get information by searching for your city.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default App;
