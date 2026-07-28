import styles from "./WaitListItemEditor.module.css";
import { useState } from "react";

const WaitListItemEditor = ({ onAddWaitListItem }) => {
  const [name, setName] = useState("");
  const [tickets, setTickets] = useState(0);
  const [email, setEmail] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const createWaitListItem = () => {
    if (name == "" || tickets <= 0 || email == "") {
      setErrorMessage("All fields are required.");
      return;
    }

    const waitListItemData = { name, tickets, email };

    setErrorMessage("");
    onAddWaitListItem(waitListItemData);
  };

  return (
    <section className={styles.waitListItemEditor}>
      <article className={styles.form}>
        <section className={styles.formField}>
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} />
        </section>
        <section className={styles.formField}>
          <label htmlFor="tickets"># Tickets:</label>
          <input
            type="number"
            id="tickets"
            step="1"
            value={tickets}
            onChange={(e) => setTickets(Number(e.target.value))}
          />
        </section>
        <section className={styles.formField}>
          <label htmlFor="email">Email:</label>
          <input type="text" id="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </section>
      </article>
      <article className={styles.controls}>
        <div className={styles.errorMessage}>{errorMessage}</div>
        <button onClick={createWaitListItem}>Create Ticket</button>
      </article>
    </section>
  );
};

export default WaitListItemEditor;
