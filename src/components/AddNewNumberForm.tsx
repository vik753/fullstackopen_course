import React, { useState } from "react";
import type { PersonType } from "../services/person.service.ts";
import styles from "./AddNewNumberForm.module.scss";

export const AddNewNumberForm = ({
  postNewPerson,
}: {
  postNewPerson: (person: Partial<PersonType>) => Promise<void>;
}) => {
  const [name, setName] = useState<string>("");
  const [number, setNumber] = useState<string>("");

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!name || !number) return;
    const newRowPerson = { name, number };
    await postNewPerson(newRowPerson);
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
        disabled={!name || !number}
        className={styles.submitButton}
        type="submit"
        onClick={handleSubmit}
      >
        Submit
      </button>
    </form>
  );
};
