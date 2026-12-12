/**
 * Current weather outside "my window" on the Playground desk: Hayward, CA,
 * at Cal State East Bay. Fetched on the server from Open-Meteo (free, no API
 * key), so nothing about visitors is sent anywhere.
 */

export const deskWeatherConditions = ["clear", "partly", "cloudy", "rain", "snow", "storm"] as const;
export type DeskWeatherCondition = (typeof deskWeatherConditions)[number];

export type DeskWeather = {
  condition: DeskWeatherCondition;
  isDay: boolean;
  temperatureF: number;
  /** Plain words for the caption, e.g. "partly cloudy" */
  description: string;
};

const place = { latitude: 37.6566, longitude: -122.057 };

/** How long a weather reading is reused before asking again, in seconds. */
export const weatherRefreshSeconds = 1800;

export async function getDeskWeather(): Promise<DeskWeather | null> {
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.search = new URLSearchParams({
    latitude: String(place.latitude),
    longitude: String(place.longitude),
    current: "temperature_2m,weather_code,is_day",
    temperature_unit: "fahrenheit",
    timezone: "America/Los_Angeles",
  }).toString();

  try {
    const response = await fetch(url, { next: { revalidate: weatherRefreshSeconds } });
    if (!response.ok) return null;
    const data = (await response.json()) as {
      current?: { temperature_2m?: number; weather_code?: number; is_day?: number };
    };
    const current = data.current;
    if (typeof current?.temperature_2m !== "number" || typeof current.weather_code !== "number") {
      return null;
    }

    const { condition, description } = describeWeatherCode(current.weather_code);
    return {
      condition,
      isDay: current.is_day !== 0,
      temperatureF: Math.round(current.temperature_2m),
      description,
    };
  } catch {
    // No weather is fine: the window just shows its default sunny day
    return null;
  }
}

/** Open-Meteo uses WMO weather codes: https://open-meteo.com/en/docs */
function describeWeatherCode(code: number): { condition: DeskWeatherCondition; description: string } {
  if (code === 0) return { condition: "clear", description: "clear" };
  if (code === 1 || code === 2) return { condition: "partly", description: "partly cloudy" };
  if (code === 3) return { condition: "cloudy", description: "cloudy" };
  if (code === 45 || code === 48) return { condition: "cloudy", description: "foggy" };
  if (code >= 51 && code <= 57) return { condition: "rain", description: "drizzly" };
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) {
    return { condition: "rain", description: "rainy" };
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return { condition: "snow", description: "snowy" };
  }
  if (code >= 95) return { condition: "storm", description: "stormy" };
  return { condition: "partly", description: "partly cloudy" };
}
