import styles from "./ShowList.module.css";

const Show = ({ showData, onEditShow, onDeleteShow }) => {
  return (
    <article className={styles.show}>
      <section>
        <div className={styles.showName}>{showData.name}</div>
        <div className={styles.showMetadata}>
          <span className={styles.showDate}>{showData.date}</span>
          <span className={styles[showData.status]}>{showData.status}</span>
        </div>
      </section>
      <div className={styles.buttonContainer}>
        <button onClick={() => onEditShow(showData)}>Edit</button>
        <button onClick={() => onDeleteShow(showData.id)}>Delete</button>
      </div>
    </article>
  );
};

const ShowList = ({ shows, onEditShow, onDeleteShow, onSortByDate }) => {
  return (
    <>
      <button onClick={onSortByDate}>Sort by Date</button>
      <section className={styles.showList}>
        {shows.map((showData) => (
          <Show key={showData.id} showData={showData} onEditShow={onEditShow} onDeleteShow={onDeleteShow} />
        ))}
      </section>
    </>
  );
};

export default ShowList;
