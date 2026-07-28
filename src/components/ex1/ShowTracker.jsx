import styles from "./ShowTracker.module.css";
import { useState } from "react";

const STATUS = {
  UPCOMING: "upcoming",
  CONFIRMED: "confirmed",
  CANCELED: "canceled",
};

const ShowTracker = ({ onAddShow, showToEdit, onEditShowData, onCancelEdit }) => {
  const initialName = showToEdit ? showToEdit.name : "";
  const initialDate = showToEdit ? showToEdit.date : "";
  const initialStatus = showToEdit ? showToEdit.status : STATUS.UPCOMING;

  const [name, setName] = useState(initialName);
  const [date, setDate] = useState(initialDate);
  const [status, setStatus] = useState(initialStatus);
  const [errorMessage, setErrorMessage] = useState("");

  const caption = showToEdit ? "Edit Show" : "Add Show";

  const handleClick = () => {
    if (name == "" || date == "") {
      setErrorMessage("Please fill in all fields.");
      return;
    }

    setErrorMessage("");

    const show = { name, date, status };
    if (showToEdit) {
      onEditShowData(show);
    } else {
      onAddShow(show);
    }

    setName("");
    setDate("");
    setStatus(STATUS.UPCOMING);
  };

  return (
    <article className={styles.form}>
      <section className={styles.formField}>
        <label htmlFor="name">Name:</label>
        <input id="name" type="text" onChange={(e) => setName(e.target.value)} value={name} />
      </section>
      <section className={styles.formField}>
        <label htmlFor="date">Date:</label>
        <input id="date" type="date" onChange={(e) => setDate(e.target.value)} value={date} />
      </section>
      <section className={styles.formField}>
        <label htmlFor="status">Status:</label>
        <select id="status" onChange={(e) => setStatus(e.target.value)} value={status}>
          <option value={STATUS.UPCOMING}>Upcoming</option>
          <option value={STATUS.CONFIRMED}>Confirmed</option>
          <option value={STATUS.CANCELED}>Cancelled</option>
        </select>
      </section>
      <section className={styles.formField}>
        <label>&nbsp;</label>
        <div className={styles.error}>{errorMessage}</div>
      </section>
      <section className={styles.buttonContainer}>
        {showToEdit && <button onClick={onCancelEdit}>Cancel</button>}
        <button onClick={handleClick}>{caption}</button>
      </section>
    </article>
  );
};

export default ShowTracker;
