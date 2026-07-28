import styles from "./WaitList.module.css";

const WaitListItem = ({ waitListItemData, onDelete }) => {
  const handleClick = () => {
    onDelete(waitListItemData.id);
  };

  return (
    <article className={styles.waitListItem}>
      <div className={styles.name}>{waitListItemData.name}</div>
      <div className={styles.email}>{waitListItemData.email}</div>
      <div className={styles.tickets}>{waitListItemData.tickets}</div>
      <button className={styles.deleteButton} onClick={handleClick}>
        Delete
      </button>
    </article>
  );
};

const WaitList = ({ waitListItems, onDeleteWaitListItem }) => {
  return (
    <section className={styles.waitList}>
      <article className={`${styles.waitListItem} ${styles.header}`}>
        <div className={styles.name}>Name</div>
        <div className={styles.email}>Email</div>
        <div className={styles.tickets}># Tickets</div>
        <div className={styles.deleteButton}>&nbsp;</div>
      </article>

      {!waitListItems.length && <div className={styles.emptyList}>No items in the wait list.</div>}
      {waitListItems.length > 0 &&
        waitListItems.map((waitListItemData) => (
          <WaitListItem key={waitListItemData.id} waitListItemData={waitListItemData} onDelete={onDeleteWaitListItem} />
        ))}
    </section>
  );
};

export default WaitList;
