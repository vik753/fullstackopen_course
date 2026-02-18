import { useEffect, useState } from "react";
import countryService, { type Country } from "../services/country.service";

interface WeatherData {
  main: {
    temp: number;
  };
  wind: {
    speed: number;
  };
  weather: Array<{
    icon: string;
    description: string;
  }>;
}

export const CountryDetail = ({ country }: { country: Country }) => {
  const [weather, setWeather] = useState<WeatherData | null>(null);

  useEffect(() => {
    if (country.capital && country.capital.length > 0) {
      countryService
        .getWeather(country.capital[0])
        .then((data) => setWeather(data))
        .catch((err) => console.error("Error fetching weather:", err));
    }
  }, [country.capital]);

  return (
    <div>
      <h1>{country.name.common}</h1>
      <div>capital: {country.capital.join(", ")}</div>
      <div>area: {country.area}</div>
      <h3>languages:</h3>
      <ul>
        {Object.values(country.languages).map((language) => (
          <li key={language}>{language}</li>
        ))}
      </ul>
      <img
        style={{ border: "1px solid lightgray" }}
        src={country.flags.png}
        alt={country.flags.alt || `Flag of ${country.name.common}`}
        width="150"
      />
      {weather && (
        <div>
          <h2>Weather in {country.capital[0]}</h2>
          <div>temperature: {weather.main.temp} Celsius</div>
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt={weather.weather[0].description}
          />
          <div>wind: {weather.wind.speed} m/s</div>
        </div>
      )}
    </div>
  );
};
