import { useState } from "react";
import styles from "./ExpenseList.module.css";
import { CATEGORIES } from "./constants";

const Modal = ({ onSubmit, onClose }) => {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState(0);
  const [category, setCategory] = useState(CATEGORIES.VENUE);
  const [errorMessage, setErrorMessage] = useState("");

  const handleAdd = () => {
    if (!description.length || isNaN(amount) || amount < 0) {
      setErrorMessage("Please enter valid values in all fields.");
      return;
    }

    setErrorMessage("");
    const itemData = { id: crypto.randomUUID(), description, amount, category };

    onSubmit(itemData);
  };

  return (
    <section className={styles.popupContainer}>
      <div className={styles.modalBackground} onClick={() => {}}>
        <div className={styles.modal}>
          <section className={styles.header}>Add an Expense</section>
          <section className={styles.formField}>
            <label htmlFor="description">Description:</label>
            <input
              type="text"
              id="description"
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
              }}></input>
          </section>
          <section className={styles.formField}>
            <label htmlFor="amount">Amount:</label>
            <input
              type="numeric"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(parseFloat(e.target.value))}></input>
          </section>
          <section className={styles.formField}>
            <label htmlFor="category">Category:</label>
            <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value={CATEGORIES.VENUE}>Venue</option>
              <option value={CATEGORIES.TALENT}>Talent</option>
              <option value={CATEGORIES.MARKETING}>Marketing</option>
              <option value={CATEGORIES.STAFF}>Staff</option>
              <option value={CATEGORIES.OTHER}>Other</option>
            </select>
          </section>
          <section className={styles.modalButtonSection}>
            <button onClick={onClose}>Cancel</button>
            <button onClick={handleAdd}>Add</button>
          </section>
          <section className={styles.errorMessage}>{errorMessage}</section>
        </div>
      </div>
    </section>
  );
};

const ExpenseItem = ({ itemData }) => {
  const currencyFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  });
  return (
    <article className={styles.expenseItem}>
      <div className={styles.description}>{itemData.description}</div>
      <div className={styles.category}>{itemData.category}</div>
      <div className={styles.amount}>{currencyFormatter.format(itemData.amount)}</div>
    </article>
  );
};

const ExpenseList = ({ expenseListItems, onAddExpenseItem }) => {
  const [shouldShowPopup, setShouldShowPopup] = useState(false);

  const handleAdd = () => {
    setShouldShowPopup(true);
  };

  const handleModalClose = () => {
    setShouldShowPopup(false);
  };

  const handleModalSubmit = (itemData) => {
    setShouldShowPopup(false);
    onAddExpenseItem(itemData);
  };

  return (
    <>
      <section className={styles.expenseList}>
        {!expenseListItems.length && <article className={styles.emptyList}>No expense data. Spend some money!</article>}
        {expenseListItems.length > 0 &&
          expenseListItems.map((expenseItemData) => (
            <ExpenseItem key={expenseItemData.id} itemData={expenseItemData} />
          ))}
      </section>
      <section className={styles.buttonSection}>
        <button onClick={handleAdd}>Add an Expense</button>
      </section>
      {shouldShowPopup && <Modal onSubmit={handleModalSubmit} onClose={handleModalClose} />}
    </>
  );
};

export default ExpenseList;
