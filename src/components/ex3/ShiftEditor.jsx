import styles from "./ShiftEditor.module.css";
import { useState } from "react";
import { ROLES } from "./constants";

const ShiftEditor = ({ onAddShift }) => {
  const [name, setName] = useState("");
  const [role, setRole] = useState(ROLES.USHER);
  const [date, setDate] = useState("");
  const [hours, setHours] = useState(4);

  const handleClick = () => {
    const shiftData = { name, role, date, hours };

    onAddShift(shiftData);
  };

  return (
    <section className={styles.shiftEditor}>
      <article className={styles.formField}>
        <label htmlFor="name">Name:</label>
        <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} />
      </article>
      <article className={styles.formField}>
        <label htmlFor="role">Role:</label>
        <select id="role" value={role} onChange={(e) => setRole(e.target.value)}>
          {Object.values(ROLES).map((role, index) => (
            <option key={index} value={role}>
              {role}
            </option>
          ))}
        </select>
      </article>
      <article className={styles.formField}>
        <label htmlFor="date">Date:</label>
        <input type="date" id="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </article>
      <article className={styles.formField}>
        <label htmlFor="hours">Hours:</label>
        <input
          type="number"
          id="hours"
          step="0.25"
          value={hours}
          onChange={(e) => setHours(e.target.value === "" ? "" : parseFloat(e.target.value))}
        />
      </article>
      <button onClick={handleClick}>Add Shift</button>
    </section>
  );
};

export default ShiftEditor;
