export interface WeatherData {
  coord: { lat: number; lon: number };
  weather: { main: string; description: string }[];
  base?: string;
  main: { temp: number; feels_like: number; humidity: number; pressure: number };
  visibility: number;
  wind: { speed: number };
  clouds?: { all: number };
  dt?: number;
  sys: { country: string };
  timezone?: number;
  id?: number;
  name: string;
  cod?: number;
}
