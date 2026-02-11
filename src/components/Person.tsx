import type { Person as PersonType } from "../App";
import styles from "./Person.module.scss";

export const Person = ({ person }: { person: PersonType }) => {
  return (
    <div key={person.id} className={styles.container}>
      <p className={styles.name}>{person.name}</p>
      <p className={styles.number}>{person.number}</p>
    </div>
  );
};
