import { useEffect, useMemo, useState } from "react";
import countryService, { type Country } from "../services/country.service";
import { CountryDetail } from "./CountryDetail";
import { CountryList } from "./CountryList";

interface SearchResultsProps {
  search: string;
  filteredCountries: Country[];
  selectedCountry: Country | null;
  onShow: (country: Country) => void;
}

const SearchResults = ({
  search,
  filteredCountries,
  selectedCountry,
  onShow,
}: SearchResultsProps) => {
  if (selectedCountry) {
    return <CountryDetail country={selectedCountry} />;
  }

  if (search === "") {
    return <div>Please type a country name.</div>;
  }

  const count = filteredCountries.length;

  if (count > 10) {
    return <div>Too many matches, specify another filter</div>;
  }

  if (count > 1) {
    return <CountryList countries={filteredCountries} onShow={onShow} />;
  }

  if (count === 1) {
    return <CountryDetail country={filteredCountries[0]} />;
  }

  return <div>No matches found</div>;
};

export const Countries = () => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [search, setSearch] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    countryService
      .getAll()
      .then((allCountries) => {
        setCountries(allCountries);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching all countries:", error);
        setLoading(false);
      });
  }, []);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
    setSelectedCountry(null);
  };

  const filteredCountries = useMemo(
    () =>
      countries.filter((country) =>
        country.name.common.toLowerCase().includes(search.toLowerCase()),
      ),
    [countries, search],
  );

  const handleShowCountry = (country: Country) => {
    setSelectedCountry(country);
  };

  if (loading) {
    return <div>Loading countries...</div>;
  }

  return (
    <div>
      <div>
        find countries <input value={search} onChange={handleSearchChange} />
      </div>
      <SearchResults
        search={search}
        filteredCountries={filteredCountries}
        selectedCountry={selectedCountry}
        onShow={handleShowCountry}
      />
    </div>
  );
};
