import styles from "./Person.module.scss";
import { type PersonType } from "../services/person.service.ts";
import { TbTrashX } from "react-icons/tb";
import { Tooltip } from "./Tooltip.tsx";

export const Person = ({
  person,
  deletePerson,
}: {
  person: PersonType;
  deletePerson: (id: string) => void;
}) => {
  const handleDelete = () => {
    const confirmation = window.confirm(
      "Are you sure you want to delete this person?",
    );
    if (confirmation) {
      deletePerson(person.id);
    }
  };

  return (
    <div key={person.id} className={styles.container}>
      <p className={styles.name}>{person.name}</p>
      <p className={styles.number}>{person.number}</p>
      <div className={styles.deleteButtonContainer}>
        <Tooltip text={"Delete"}>
          <button className={styles.deleteButton} onClick={handleDelete}>
            <TbTrashX />
          </button>
        </Tooltip>
      </div>
    </div>
  );
};
