import styles from "./Exercise2.module.css";
import { useState } from "react";
import ExpenseList from "./ExpenseList";
import { CATEGORIES } from "./constants";

const createDefaultTotals = () => {
  return Object.values(CATEGORIES).reduce((acc, category) => {
    acc[category] = 0;
    return acc;
  }, {});
};

const Exercise2 = () => {
  const [expenseListItems, setExpenseListItems] = useState([]);
  const [totals, setTotals] = useState(createDefaultTotals());

  const addExpenseItem = (itemData) => {
    const newExpenseListItems = [...expenseListItems, itemData];
    const newTotals = createDefaultTotals();

    console.log(newTotals);

    newExpenseListItems.forEach((item) => {
      newTotals[item.category] += item.amount;
    });

    setExpenseListItems(newExpenseListItems);
    setTotals(newTotals);
  };

  const calculateGrandTotal = () => {
    let grandTotal = 0;
    Object.values(CATEGORIES).forEach((category) => {
      grandTotal += totals[category];
    });

    return grandTotal;
  };

  return (
    <>
      <section className={styles.exercise2}>
        <ExpenseList expenseListItems={expenseListItems} onAddExpenseItem={addExpenseItem} />
      </section>
      <section className={styles.totals}>
        {Object.values(CATEGORIES).map((category, index) => (
          <article key={index} className={styles.categoryTotal}>
            <div>{category}:</div>
            <div>{totals[category]}</div>
          </article>
        ))}
        <article className={styles.categoryTotal}>
          <div>TOTAL:</div>
          <div>{calculateGrandTotal()}</div>
        </article>
      </section>
    </>
  );
};

export default Exercise2;
