import styles from "./ShiftList.module.css";
import { ROLES } from "./constants";

const Shift = ({ shiftData }) => {
  return (
    <section className={styles.shift}>
      <div className={styles.name}>{shiftData.name}</div>
      <div className={styles.role}>{shiftData.role}</div>
      <div className={styles.date}>{shiftData.date}</div>
      <div className={styles.hours}>{shiftData.hours}</div>
    </section>
  );
};

const ShiftList = ({ shifts }) => {
  return (
    <section className={styles.shiftList}>
      <article className={styles.filter}>
        <section>
          <label htmlFor="filterByAll">No Filter</label>
          <input type="checkbox" checked="true" />
        </section>
        <section>
          <label htmlFor="filterBy">Filter By:</label>
          <select id="role" defaultValue={ROLES.USHER}>
            {Object.values(ROLES).map((role, index) => (
              <option key={index} value={role}>
                {role}
              </option>
            ))}
          </select>
        </section>
      </article>
      <article className={styles.list}>
        <section className={styles.shift}>
          <div className={styles.name}>
            <strong>Name</strong>
          </div>
          <div className={styles.role}>
            <strong>Role</strong>
          </div>
          <div className={styles.date}>
            <strong>Date</strong>
          </div>
          <div className={styles.hours}>
            <strong>Hours</strong>
          </div>
        </section>
        {shifts.length > 0 && shifts.map((shiftData) => <Shift key={shiftData.id} shiftData={shiftData} />)}
      </article>
    </section>
  );
};

export default ShiftList;
