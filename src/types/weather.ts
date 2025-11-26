export type SupportedUnits = "standard" | "metric" | "imperial";

export interface WeatherResponse {
  location: {
    name: string;
    country: string;
    coordinates: {
      lon: number;
      lat: number;
    };
    timezoneOffset: number;
  };
  weather: Array<{
    id: number;
    main: string;
    description: string;
    icon: string;
  }>;
  temperature: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
  };
  wind: {
    speed: number;
    deg: number;
    gust?: number;
  };
  timestamp: number;
  units: SupportedUnits;
  lang: string;
}
