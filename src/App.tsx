import { useEffect, useState } from "react";
import axios from "axios";
import { Person } from "./components/Person";
import { Loading } from "./components/Loading.tsx";
import { ErrorComponent } from "./components/ErrorComponent.tsx";

export type Person = {
  name: string;
  number: string;
  id: string;
};

const getPersons = async (setLoading: () => void): Promise<Person[]> => {
  setLoading();
  const response = await axios.get<Person[]>("http://localhost:3001/persons");
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return response.data;
};

function App() {
  const [persons, setPersons] = useState<Person[]>([]);
  const [error, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    getPersons(() => setIsLoading(true))
      .then((personsData) => {
        setError("");
        setPersons(personsData);
      })
      .catch((err) => {
        const newError =
          err instanceof Error
            ? `We can't get persons. Please try again later. ${err.message}`
            : "We can't get persons. Please try again later.";
        setError(newError);
      })
      .finally(() => setIsLoading(false));
  }, []);

  if (error.length > 0) {
    return <ErrorComponent error={error} />;
  }

  if (isLoading) {
    return <Loading />;
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "6px",
        margin: "24px",
      }}
    >
      {persons.map((person) => (
        <Person key={person.id} person={person} />
      ))}
    </div>
  );
}

export default App;
