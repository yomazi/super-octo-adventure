// level 1 - 22 minutes, clean
// level 2 - 15 minutes, clean (one styling bug)
// level 3 - 23 minutes, two bugs
// level 4 - 13 minutes, clean

import styles from "./Exercise7.module.css";
import { useState } from "react";

const isOverdue = (dueDate) => {
  const diff = new Date(dueDate) - new Date();
  return diff < 0;
};

const isOverdueBy14Days = (dueDate) => {
  const MS_PER_DAY = 1000 * 60 * 60 * 24;
  const diff = new Date(dueDate) - new Date();
  const daysOverdue = -diff / MS_PER_DAY;
  return daysOverdue >= 14;
};

const addDays = (date, daysToAdd) => {
  const result = new Date(date);

  result.setDate(result.getDate() + daysToAdd);
  return result;
};

const LoanEditor = ({ onAddLoan }) => {
  const [name, setName] = useState("");
  const [item, setItem] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleClick = () => {
    if (!name || !item || !dueDate) {
      setErrorMessage("all fields are required.");
      return;
    }

    setErrorMessage("");

    const loanData = { name, item, dueDate, extensionCount: 0 };

    setName("");
    setItem("");
    setDueDate("");

    onAddLoan(loanData);
  };

  return (
    <>
      <section className={styles.loanEditor}>
        <article className={styles.formField}>
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} />
        </article>
        <article className={styles.formField}>
          <label htmlFor="item">Item:</label>
          <input type="text" id="item" value={item} onChange={(e) => setItem(e.target.value)} />
        </article>
        <article className={styles.formField}>
          <label htmlFor="date">Due Date:</label>
          <input type="date" id="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
        </article>
        <button onClick={handleClick}>Submit</button>
      </section>
      <section className={styles.validationError}>{errorMessage}</section>
    </>
  );
};

const Loan = ({ loanData, onReturn, isLoanOverdue, isLoanOverdueBy14Days, onExtend, onResetExtensions }) => {
  const [isExtending, setIsExtending] = useState(false);
  const [extendByDays, setExtendByDays] = useState(1);

  const canExtend = loanData.extensionCount < 2;

  const handleReturn = () => {
    const id = loanData.id;

    onReturn(id);
  };

  const handleExtend = () => {
    setIsExtending(true);
  };

  const handleExtendSubmit = () => {
    const id = loanData.id;
    const newDueDate = addDays(loanData.dueDate, extendByDays).toISOString().split("T")[0];

    onExtend(id, newDueDate);
    setIsExtending(false);
  };

  const handleExtendCancel = () => {
    setIsExtending(false);
  };

  const handleResetExtensions = () => {
    const id = loanData.id;

    onResetExtensions(id);
  };

  let extensionCountClassName = styles.extensionCount;

  if (!canExtend) {
    extensionCountClassName = `${extensionCountClassName} ${styles.cannotExtend}`;
  }

  let articleClassName = styles.loan;

  if (isLoanOverdueBy14Days) {
    articleClassName = `${articleClassName} ${styles.overdueLoanBy14Days}`;
  } else if (isLoanOverdue) {
    articleClassName = `${articleClassName} ${styles.overdueLoan}`;
  }

  return (
    <article className={articleClassName}>
      <div className={styles.name}>{loanData.name}</div>
      <div className={styles.item}>{loanData.item}</div>
      <div className={styles.dueDate}>{loanData.dueDate}</div>
      <div className={extensionCountClassName}>{loanData.extensionCount}</div>
      <button onClick={handleReturn}>Return</button>
      {canExtend && (
        <button onClick={handleExtend} disabled={isExtending}>
          Extend
        </button>
      )}
      {!canExtend && (
        <>
          <div className={styles.validationError}>Max extensions reached!</div>{" "}
          <button onClick={handleResetExtensions}>Reset</button>
        </>
      )}
      {isExtending && (
        <article>
          <input
            type="number"
            id="days"
            step="1"
            min="1"
            value={extendByDays}
            onChange={(e) => setExtendByDays(Number(e.target.value))}
          />
          <button onClick={handleExtendSubmit}>Submit</button>
          <button onClick={handleExtendCancel}>Cancel</button>
        </article>
      )}
    </article>
  );
};

const LoanList = ({ loans, onReturnLoan, onExtendLoan, onResetExtensions }) => {
  const [filterBy, setFilterBy] = useState("none");
  const [sortBy, setSortBy] = useState("none");
  const overdueLoans = loans.filter((loan) => isOverdue(loan.dueDate));
  const overdueIds = new Set(overdueLoans.map((loan) => loan.id));

  const overdueIdsBy14Days = new Set(
    overdueLoans.filter((loan) => isOverdueBy14Days(loan.dueDate)).map((loan) => loan.id),
  );

  let filteredLoans = [...loans];

  if (filterBy === "overdueOnly") {
    filteredLoans = [...overdueLoans];
  } else if (filterBy === "notOverdue") {
    filteredLoans = loans.filter((loan) => !isOverdue(loan.dueDate));
  }

  let sortedLoans = filteredLoans;

  if (sortBy !== "none") {
    sortedLoans = filteredLoans.sort((loanA, loanB) => loanA[sortBy].localeCompare(loanB[sortBy]));
  }

  return (
    <>
      <section className={styles.filterAndSort}>
        <article className={styles.formField}>
          <label htmlFor="filterBy">Filter By:</label>
          <select id="filterBy" value={filterBy} onChange={(e) => setFilterBy(e.target.value)}>
            <option value="none">No Filter</option>
            <option value="overdueOnly">Overdue Only</option>
            <option value="notOverdue">Not Overdue</option>
          </select>
        </article>
        <article className={styles.formField}>
          <label htmlFor="sortBy">Sort By:</label>
          <select id="sortBy" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="none">No Filter</option>
            <option value="dueDate">Due Date</option>
            <option value="name">Name</option>
          </select>
        </article>
      </section>
      <section className={styles.loanList}>
        {!sortedLoans.length && <article>No loans to list.</article>}
        {!!sortedLoans.length &&
          sortedLoans.map((loan) => (
            <Loan
              key={loan.id}
              loanData={loan}
              onReturn={onReturnLoan}
              isLoanOverdue={overdueIds.has(loan.id)}
              isLoanOverdueBy14Days={overdueIdsBy14Days.has(loan.id)}
              onExtend={onExtendLoan}
              onResetExtensions={onResetExtensions}
            />
          ))}
      </section>
      <section className={styles.overdueLoans}>
        <article>Overdue loans: {overdueLoans.length}</article>
      </section>
    </>
  );
};

const Exercise7 = () => {
  const [loans, setLoans] = useState([]);

  const onAddLoan = (loanData) => {
    const newLoan = { ...loanData, id: crypto.randomUUID() };

    setLoans((previousLoans) => {
      const newLoans = [...previousLoans, newLoan];

      return newLoans;
    });
  };

  const onReturnLoan = (idToReturn) => {
    setLoans((previousLoans) => {
      const newLoans = previousLoans.filter((loan) => loan.id != idToReturn);

      return newLoans;
    });
  };

  const onExtendLoan = (idToExtend, newDueDate) => {
    setLoans((previousLoans) => {
      const newLoans = previousLoans.map((loan) =>
        loan.id === idToExtend ? { ...loan, dueDate: newDueDate, extensionCount: loan.extensionCount + 1 } : loan,
      );

      return newLoans;
    });
  };

  const onResetExtensions = (idToReset) => {
    setLoans((previousLoans) => {
      const newLoans = previousLoans.map((loan) => (loan.id === idToReset ? { ...loan, extensionCount: 0 } : loan));

      return newLoans;
    });
  };

  return (
    <main className={styles.exercise7}>
      <LoanEditor onAddLoan={onAddLoan} />
      <LoanList
        loans={loans}
        onReturnLoan={onReturnLoan}
        onExtendLoan={onExtendLoan}
        onResetExtensions={onResetExtensions}
      />
    </main>
  );
};

export default Exercise7;
