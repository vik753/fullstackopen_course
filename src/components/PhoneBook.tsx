import { useEffect, useState } from "react";
import { Person } from "./Person";
import { Loading } from "./Loading.tsx";
import { Message } from "./messages/Message.tsx";
import { AddNewNumberForm } from "./AddNewNumberForm.tsx";
import { type PersonType, PersonService } from "../services/person.service";
import styles from "../App.module.scss";

export const PhoneBook = () => {
  const [persons, setPersons] = useState<PersonType[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showLayout, setShowLayout] = useState<boolean>(false);
  const [toast, setToast] = useState<{
    message: string;
    type: "positive" | "negative";
  } | null>(null);

  const showMessage = (
    message: string,
    type: "positive" | "negative" = "positive",
    duration = 3000,
  ) => {
    setToast({ message, type });
    window.setTimeout(() => setToast(null), duration);
  };

  useEffect(() => {
    const getPersonsFn = async () => {
      setIsLoading(true);
      try {
        const personsData = await PersonService.getPersons();
        setPersons(personsData);
      } catch (err) {
        const msg =
          err instanceof Error
            ? err.message
            : "We can't get persons. Please try again later.";
        showMessage(msg, "negative", 4800);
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
      await PersonService.editPerson(person);
      setPersons(persons.map((p) => (p.id === person.id ? person : p)));
      showMessage(`Updated ${person.name}`, "positive", 4800);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "We can't edit this person. Please try again later.";
      showMessage(msg, "negative", 4800);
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
      const newPerson = await PersonService.postNewPerson(person);
      setPersons(() => [...persons, newPerson]);
      showMessage(`Added ${newPerson.name}`, "positive", 4800);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "We can't add a new person. Please try again later.";
      showMessage(msg, "negative", 4800);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeletePerson = async (id: string) => {
    setIsLoading(true);
    try {
      await PersonService.deletePerson(id);
      setPersons(persons.filter((person) => person.id !== id));
      showMessage("Deleted person", "positive", 3600);
    } catch (err) {
      const msg =
        err instanceof Error
          ? `Error: ${err.message}. We can't delete a person. Please try again later.`
          : "Error. We can't delete a person. Please try again later.";
      showMessage(msg, "negative", 4800);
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
        </>
      )}
      {toast && <Message message={toast.message} type={toast.type} />}
    </>
  );
};
