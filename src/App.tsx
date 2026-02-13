import { useEffect, useState } from "react";
import { Person } from "./components/Person";
import { Loading } from "./components/Loading.tsx";
import { ErrorComponent } from "./components/ErrorComponent.tsx";
import { AddNewNumberForm } from "./components/AddNewNumberForm.tsx";
import { type PersonType, PersonService } from "./services/person.service";
import styles from "./App.module.scss";

function App() {
  const [persons, setPersons] = useState<PersonType[]>([]);
  const [error, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showLayout, setShowLayout] = useState<boolean>(false);

  useEffect(() => {
    const getPersonsFn = async () => {
      setIsLoading(true);
      try {
        const personsData = await PersonService.getPersons();
        setError("");
        setPersons(personsData);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "We can't get persons. Please try again later.",
        );
      } finally {
        setIsLoading(false);
        setShowLayout(true);
      }
    };

    getPersonsFn();
  }, []);

  const postNewPerson = async (person: Partial<PersonType>) => {
    try {
      setIsLoading(true);
      setError("");
      const newPerson = await PersonService.postNewPerson(person);
      setPersons(() => [...persons, newPerson]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "We can't add a new person. Please try again later.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeletePerson = async (id: string) => {
    setIsLoading(true);
    try {
      setError("");
      await PersonService.deletePerson(id);
      setPersons(persons.filter((person) => person.id !== id));
    } catch (err) {
      setError(
        err instanceof Error
          ? `Error: ${err.message}. We can't delete a person. Please try again later.`
          : "Error. We can't delete a person. Please try again later.",
      );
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
      {showLayout && (
        <>
          <div className={styles.container}>
            <h2>Add a new number</h2>
            <AddNewNumberForm postNewPerson={postNewPerson} />
          </div>
          <div className={styles.container}>
            <h2>Phonebook</h2>
            {persons.map((person) => (
              <Person
                key={person.id}
                person={person}
                deletePerson={handleDeletePerson}
              />
            ))}
          </div>
        </>
      )}
    </>
  );
}

export default App;
