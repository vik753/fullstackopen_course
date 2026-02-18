import { useEffect, useState } from "react";
import { Person } from "./components/Person";
import { Loading } from "./components/Loading.tsx";
import { AddNewNumberForm } from "./components/AddNewNumberForm.tsx";
import { type PersonType, PersonService } from "./services/person.service";
import styles from "./App.module.scss";
import { Message, type MessageType } from "./components/messages/Message.tsx";

function App() {
  const [persons, setPersons] = useState<PersonType[]>([]);
  const [message, setMessage] = useState<MessageType | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showLayout, setShowLayout] = useState<boolean>(false);

  const setErrorMessage = (text: string) => {
    setMessage({ message: text, type: "negative" });
    setTimeout(() => setMessage(null), 5000);
  };

  const setPositiveMessage = (text: string) => {
    setMessage({ message: text, type: "positive" });
    setTimeout(() => setMessage(null), 5000);
  };

  useEffect(() => {
    const getPersonsFn = async () => {
      setIsLoading(true);
      try {
        const personsData = await PersonService.getPersons();
        setMessage(null);
        setPersons(personsData);
        setPositiveMessage("Persons successfully loaded!");
      } catch (err) {
        const errorMessage =
          err instanceof Error
            ? err.message
            : "We can't get persons. Please try again later.";
        setErrorMessage(errorMessage);
      } finally {
        setIsLoading(false);
        setShowLayout(true);
      }
    };

    getPersonsFn();
  }, []);

  const editPerson = async (person: PersonType) => {
    try {
      setIsLoading(true);
      setMessage(null);
      const newPerson = await PersonService.editPerson(person);
      const newPersons = persons.map((p) =>
        p.id === person.id ? newPerson : p,
      );
      setPersons(() => newPersons as PersonType[]);
      setPositiveMessage("Person successfully updated!");
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? `We can't update ${person.name}. Please try again later. ${err.message}`
          : "We can't update this person. Please try again later.";
      setErrorMessage(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const checkNewPerson = (
    personName: PersonType["name"] | undefined,
  ): PersonType["id"] | null => {
    return persons.filter((person) => person.name === personName)[0]?.id;
  };

  const postNewPerson = async (person: Partial<PersonType>) => {
    const personId = checkNewPerson(person.name);

    if (personId) {
      const shouldRewritePersonNumber = window.confirm(
        `Person with name ${person.name} already exists. Do you want to rewrite their phone number?`,
      );
      if (!shouldRewritePersonNumber) {
        return;
      }
      await editPerson({ id: personId, ...person } as PersonType);
      return;
    }

    try {
      setIsLoading(true);
      setMessage(null);
      const newPerson = await PersonService.postNewPerson(person);
      setPersons(() => [...persons, newPerson]);
      setPositiveMessage("Person successfully added!");
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : "We can't add a new person. Please try again later.";
      setErrorMessage(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeletePerson = async (id: string) => {
    setIsLoading(true);
    try {
      setMessage(null);
      await PersonService.deletePerson(id);
      setPersons(persons.filter((person) => person.id !== id));
      setPositiveMessage("Person successfully deleted!");
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? `Error: ${err.message}. We can't delete a person. Please try again later.`
          : "Error. We can't delete a person. Please try again later.";
      setErrorMessage(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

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
          {message && (
            <Message
              key={message.message}
              message={message.message}
              type={message.type}
            />
          )}
        </>
      )}
    </>
  );
}

export default App;
