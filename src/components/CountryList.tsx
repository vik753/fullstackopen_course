import { type Country } from "../services/country.service";

interface CountryListProps {
  countries: Country[];
  onShow: (country: Country) => void;
}

export const CountryList = ({ countries, onShow }: CountryListProps) => {
  return (
    <div>
      {countries.map((country) => (
        <div key={country.name.common}>
          {country.name.common}{" "}
          <button onClick={() => onShow(country)}>show</button>
        </div>
      ))}
    </div>
  );
};
