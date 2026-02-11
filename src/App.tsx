import axios from "axios";
import { useEffect, useState } from "react";
import { Person } from "./components/Person";
import { Loading } from "./components/Loading.tsx";
import { ErrorComponent } from "./components/ErrorComponent.tsx";
import { AddNewNumberForm } from "./components/AddNewNumberForm.tsx";
import styles from "./App.module.scss";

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

  const postNewPerson = async (person: Partial<Person>) => {
    try {
      setError("");
      setIsLoading(true);
      const response = await axios.post(
        "http://localhost:3001/persons",
        person,
      );
      const newPerson = response.data;
      setPersons(() => [...persons, newPerson]);
      return response.data;
    } catch (err) {
      console.error(err);
      const newError =
        err instanceof Error
          ? `We can't add a new person. Please try again later. ${err.message}`
          : "We can't add a new person. Please try again later.";
      setError(newError);
    } finally {
      setIsLoading(false);
    }
  };

  if (error.length > 0) {
    return <ErrorComponent error={error} />;
  }

  if (isLoading) {
    return <Loading />;
  }

  return (
    <>
      <div className={styles.container}>
        <h2>Add a new number</h2>
        <AddNewNumberForm postNewPerson={postNewPerson} />
      </div>
      <div className={styles.container}>
        <h2>Phonebook</h2>
        {persons.map((person) => (
          <Person key={person.id} person={person} />
        ))}
      </div>
    </>
  );
}

export default App;
