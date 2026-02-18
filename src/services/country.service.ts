import axios from "axios";

const baseUrl = "https://studies.cs.helsinki.fi/restcountries/api";
const weatherUrl = "https://api.openweathermap.org/data/2.5/weather";

export interface Country {
  name: {
    common: string;
    official: string;
  };
  capital: string[];
  area: number;
  languages: { [key: string]: string };
  flags: {
    png: string;
    svg: string;
    alt: string;
  };
}

const getAll = async (): Promise<Country[]> => {
  const response = await axios.get(`${baseUrl}/all`);
  return response.data;
};

const getWeather = async (city: string) => {
  const apiKey = import.meta.env.VITE_SOME_KEY;
  if (!apiKey) {
    throw new Error("Weather API key is missing");
  }
  const response = await axios.get(
    `${weatherUrl}?q=${city}&appid=${apiKey}&units=metric`,
  );
  return response.data;
};

export default { getAll, getWeather };
