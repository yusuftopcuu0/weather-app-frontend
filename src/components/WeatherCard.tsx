import type { WeatherResponse } from "../types/weather";

interface WeatherCardProps {
  data: WeatherResponse;
  updatedAt?: string | null;
}

const iconUrl = (icon: string) =>
  `https://openweathermap.org/img/wn/${icon}@4x.png`;

const formatTemp = (value: number, units: WeatherResponse["units"]) => {
  const suffix = units === "imperial" ? "°F" : units === "metric" ? "°C" : "K";
  return `${Math.round(value)}${suffix}`;
};

export const WeatherCard = ({ data, updatedAt }: WeatherCardProps) => {
  const current = data.weather.at(0);
  return (
    <section className="rounded-4xl relative overflow-hidden bg-gradient-to-br from-blue-600/80 via-indigo-700/80 to-slate-900/80 p-8 text-white shadow-2xl">
      <div className="absolute inset-0 bg-white/5 mix-blend-overlay" />
      <div className="relative z-10 flex flex-col gap-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-white/70">
              Now
            </p>
            <h1 className="text-4xl font-semibold">
              {data.location.name}, {data.location.country}
            </h1>
            {current && (
              <p className="text-lg capitalize text-white/80">
                {current.description}
              </p>
            )}
          </div>
          {current && (
            <img
              src={iconUrl(current.icon)}
              alt={current.description}
              className="h-28 w-28 drop-shadow-2xl"
            />
          )}
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div>
            <p className="text-sm uppercase tracking-widest text-white/60">
              Temperature
            </p>
            <p className="text-5xl font-bold leading-tight">
              {formatTemp(data.temperature.temp, data.units)}
            </p>
            <p className="text-sm text-white/70">
              Feels like {formatTemp(data.temperature.feels_like, data.units)}
            </p>
          </div>

          <div className="rounded-3xl bg-white/10 p-4">
            <p className="text-sm uppercase tracking-widest text-white/60">
              Detaıls
            </p>
            <ul className="mt-3 space-y-1 text-sm">
              <li>Min: {formatTemp(data.temperature.temp_min, data.units)}</li>
              <li>Max: {formatTemp(data.temperature.temp_max, data.units)}</li>
              <li>Humidity: %{data.temperature.humidity}</li>
              <li>Pressure: {data.temperature.pressure} hPa</li>
            </ul>
          </div>

          <div className="rounded-3xl bg-white/10 p-4">
            <p className="text-sm uppercase tracking-widest text-white/60">
              Wınd
            </p>
            <ul className="mt-3 space-y-1 text-sm">
              <li>
                Speed: {Math.round(data.wind.speed)}{" "}
                {data.units === "imperial" ? "mph" : "m/sn"}
              </li>
              <li>Direction: {data.wind.deg}°</li>
              {data.wind.gust && (
                <li>Gust: {Math.round(data.wind.gust)} m/sn</li>
              )}
            </ul>
          </div>
        </div>

        {updatedAt && (
          <footer className="flex flex-wrap gap-4 text-sm text-white/70">
            <span>Updated at: {updatedAt}</span>
          </footer>
        )}
      </div>
    </section>
  );
};
