import { useCallback, useEffect, useState, useMemo } from "react";

import type { SupportedUnits, WeatherResponse } from "../types/weather";

type FetchState = "idle" | "loading" | "error" | "success";

export interface WeatherQuery {
  city: string;
  units: SupportedUnits;
  lang: string;
}

const buildUrl = (query: WeatherQuery) => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL ?? "";
  const base = backendUrl ? `${backendUrl}/api/weather` : "/api/weather";
  const search = new URLSearchParams({
    city: query.city,
    units: query.units,
    lang: query.lang,
  });

  return `${base}?${search.toString()}`;
};

const getLocalTime = (timestamp: number, offsetSeconds: number) => {
  const date = new Date((timestamp + offsetSeconds) * 1000);
  return date.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const useWeather = (initialQuery: WeatherQuery) => {
  const [query, setQuery] = useState(initialQuery);
  const [status, setStatus] = useState<FetchState>("idle");
  const [data, setData] = useState<WeatherResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = useCallback(
    async (nextQuery: WeatherQuery = query) => {
      setStatus("loading");
      setError(null);
      try {
        const response = await fetch(buildUrl(nextQuery));
        if (!response.ok) {
          const body = await response.json().catch(() => ({}));
          throw new Error(body.message ?? "Something went wrong.");
        }
        const payload: WeatherResponse = await response.json();
        setData(payload);
        setStatus("success");
        setQuery(nextQuery);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Something went wrong.";
        setError(message);
        setStatus("error");
      }
    },
    [query]
  );

  useEffect(() => {
    fetchWeather(initialQuery);
  }, []);

  const updatedAt = useMemo(() => {
    if (!data) return null;
    return getLocalTime(data.timestamp, data.location.timezoneOffset);
  }, [data]);

  return {
    data,
    status,
    error,
    query,
    updatedAt,
    refetch: fetchWeather,
  };
};
