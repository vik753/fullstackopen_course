import React, { useState } from "react";
import type { Person } from "../App.tsx";
import styles from "./AddNewNumberForm.module.scss";

export const AddNewNumberForm = ({
  postNewPerson,
}: {
  postNewPerson: (person: Partial<Person>) => Promise<Person>;
}) => {
  const [name, setName] = useState<string>("");
  const [number, setNumber] = useState<string>("");

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const newRowPerson = { name, number };
    const newPerson = await postNewPerson(newRowPerson);
    window.alert(
      `The new Person has been added successfully {name: ${newPerson.name}, number: ${newPerson.number}}`,
    );
    setName("");
    setNumber("");
  };

  return (
    <form className={styles.form}>
      <div className={styles.row}>
        <label htmlFor="name">Name</label>
        <input
          type="text"
          placeholder="Name"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className={styles.row}>
        <label htmlFor="number">Number</label>
        <input
          type="text"
          placeholder="Number"
          id="number"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
        />
      </div>
      <button
        className={styles.submitButton}
        type="submit"
        onClick={handleSubmit}
      >
        Submit
      </button>
    </form>
  );
};
