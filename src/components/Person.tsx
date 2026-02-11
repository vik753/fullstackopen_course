import type { Person as PersonType } from "../App";

export const Person = ({ person }: { person: PersonType }) => {
  return (
    <div
      key={person.id}
      style={{
        display: "flex",
        padding: "6px",
        backgroundColor: "lightgrey",
        borderRadius: "6px",
        width: "fit-content",
        minWidth: "300px",
      }}
    >
      <p style={{ paddingRight: "6px", minWidth: "150px", margin: "0" }}>
        {person.name}
      </p>
      <p style={{ paddingRight: "6px", minWidth: "100px", margin: "0" }}>
        {person.number}
      </p>
    </div>
  );
};
