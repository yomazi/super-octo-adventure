// level 1 - 21.5 minutes, clean

import styles from "./Main.module.css";
import { useState } from "react";

const MIN_HOURS = 4; // a shift of fewer than 4 hours isn't worth asking someone to come in for
const BADGE_OF_HONOR_MIN_HOURS = 40; // minimum volunteer hours to qualify for a badge of honor

const isDateBetween = (dateStr, dateBegin, dateEnd) => {
  const date = new Date(dateStr);
  const begin = new Date(dateBegin);
  const end = new Date(dateEnd);

  if (dateBegin.length && dateEnd.length) {
    return date >= begin && date <= end;
  }

  if (dateBegin.length && !dateEnd.length) {
    return date >= begin;
  }

  if (!dateBegin.length && dateEnd.length) {
    return date <= end;
  }

  return true;
};

const VolunteerShiftEditor = ({ onAddShift }) => {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [hours, setHours] = useState(MIN_HOURS);
  const [errorMessage, setErrorMessage] = useState("");

  const handleAddShift = () => {
    if (!name.length || !date.length || hours < MIN_HOURS) {
      setErrorMessage("all fields are required.  Minimum #hours is 4.");
      return;
    }

    setErrorMessage("");

    const shiftData = { name, date, hours };

    onAddShift(shiftData);

    setName("");
    setDate("");
    setHours(MIN_HOURS);
  };

  return (
    <>
      <section className={styles.volunteerShiftEditor}>
        <article className={styles.formField}>
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} />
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
            min="4"
            step="0.25"
            value={hours}
            onChange={(e) => setHours(Number(e.target.value))}
          />
        </article>
        <button onClick={handleAddShift}>Add Shift</button>
      </section>
      <article className={styles.errorMessage}>{errorMessage}</article>
    </>
  );
};

const Shift = ({ data, onDeleteShift, hasBadgeOfHonor }) => {
  const handleDelete = () => {
    const id = data.id;

    onDeleteShift(id);
  };

  const nameClass = hasBadgeOfHonor ? `${styles.name} ${styles.badgeOfHonor}` : styles.name;

  return (
    <article className={styles.shift}>
      <div className={nameClass}>{data.name}</div>
      <div className={styles.date}>{data.date}</div>
      <div className={styles.hours}>{data.hours}</div>
      <button onClick={handleDelete}>Delete</button>
    </article>
  );
};

const ExportableList = ({ shifts, volunteers, badgeOfHonorNames, hoursByVolunteer }) => {
  const [shouldShowReport, setShouldShowReport] = useState(false);
  const [prioritizeBadgeOfHonor, setPrioritizeBadgeOfHonor] = useState(false);

  const shiftsByVolunteer = {};
  shifts.forEach((shift) => {
    const s = shiftsByVolunteer[shift.name];

    shiftsByVolunteer[shift.name] = s === undefined ? [shift] : [...s, shift];
  });

  const toggleShouldShowReport = () => {
    setShouldShowReport((previousValue) => !previousValue);
  };

  const togglePrioritizeBadgeOfHonor = () => {
    setPrioritizeBadgeOfHonor((previousValue) => !previousValue);
  };

  const sortedVolunteers = prioritizeBadgeOfHonor
    ? [...volunteers].sort((a, b) => {
        const aHasBadge = badgeOfHonorNames.has(a);
        const bHasBadge = badgeOfHonorNames.has(b);
        return bHasBadge - aHasBadge;
      })
    : [...volunteers];

  const averageHoursPerShift = (volunteer) => {
    const s = shiftsByVolunteer[volunteer];

    if (s) {
      let totalHours = 0;
      s.forEach((shift) => {
        totalHours += shift.hours;
      });
      const averageHours = totalHours / s.length;

      return averageHours;
    }

    return 0;
  };
  return (
    <>
      <section className={styles.filterExportableReport}>
        <article className={styles.formField}>
          <label htmlFor="shouldShowReport">Show Summary Report: </label>
          <input type="checkbox" id="shouldShowReport" checked={shouldShowReport} onChange={toggleShouldShowReport} />
        </article>
        <article className={styles.formField}>
          <label htmlFor="prioritizeBadgeOfHonor">Prioritize Badge of Honor: </label>
          <input
            type="checkbox"
            id="prioritizeBadgeOfHonor"
            checked={prioritizeBadgeOfHonor}
            onChange={togglePrioritizeBadgeOfHonor}
          />
        </article>
      </section>
      <section>
        {sortedVolunteers.map((v) => (
          <article key={v}>
            <div>{v}:</div>
            <div>total hours: {hoursByVolunteer[v]}</div>
            <div>number of shifts: {shiftsByVolunteer[v].length}</div>
            <div>average hours per shift: {averageHoursPerShift(v)}</div>
          </article>
        ))}
      </section>
    </>
  );
};

const VolunteerShiftList = ({ shifts, onDeleteShift }) => {
  const [filterBy, setFilterBy] = useState("none");
  const [sortBy, setSortBy] = useState("none");
  const [dateBegin, setDateBegin] = useState("");
  const [dateEnd, setDateEnd] = useState("");
  const volunteerSet = new Set(shifts.map((v) => v.name));
  const volunteers = [...volunteerSet];
  let totalHours = 0;

  let filteredShifts = [...shifts];

  if (filterBy != "none") {
    filteredShifts = shifts.filter((shift) => shift.name == filterBy);
  }

  const dateFilteredShifts = filteredShifts.filter((shift) => isDateBetween(shift.date, dateBegin, dateEnd));

  const hoursByVolunteer = {};
  const badgeOfHonorNames = new Set();

  shifts.forEach((shift) => {
    totalHours += shift.hours;

    const h = hoursByVolunteer[shift.name];

    hoursByVolunteer[shift.name] = h === undefined ? shift.hours : h + shift.hours;

    if (hoursByVolunteer[shift.name] > BADGE_OF_HONOR_MIN_HOURS) {
      badgeOfHonorNames.add(shift.name);
    }
  });

  let sortedFilteredShifts = [...dateFilteredShifts];

  if (sortBy == "date") {
    sortedFilteredShifts = sortedFilteredShifts.sort((shiftA, shiftB) => new Date(shiftA.date) - new Date(shiftB.date));
  } else if (sortBy == "hours") {
    sortedFilteredShifts = sortedFilteredShifts.sort((shiftA, shiftB) => shiftA.hours - shiftB.hours);
  }

  return (
    <>
      <section className={styles.filterAndSort}>
        <article className={styles.formField}>
          <label htmlFor="filterBy">Filter By:</label>
          <select id="filterBy" value={filterBy} onChange={(e) => setFilterBy(e.target.value)}>
            <option value="none">None</option>
            {volunteers.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </article>
        <article className={styles.formField}>
          <label htmlFor="dateBegin">Begin Date:</label>
          <input type="date" id="dateBegin" value={dateBegin} onChange={(e) => setDateBegin(e.target.value)} />
        </article>
        <article className={styles.formField}>
          <label htmlFor="dateEnd">End Date:</label>
          <input type="date" id="dateEnd" value={dateEnd} onChange={(e) => setDateEnd(e.target.value)} />
        </article>
        <article className={styles.formField}>
          <label htmlFor="sortBy">Sort By:</label>
          <select id="sortBy" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="none">None</option>
            <option value="date">Date</option>
            <option value="hours">Hours</option>
          </select>
        </article>
      </section>
      <section className={styles.volunteerShiftList}>
        {!sortedFilteredShifts.length && <article>no shifts scheduled.</article>}
        {sortedFilteredShifts.length > 0 &&
          sortedFilteredShifts.map((shift) => (
            <Shift
              key={shift.id}
              data={shift}
              hasBadgeOfHonor={badgeOfHonorNames.has(shift.name)}
              onDeleteShift={onDeleteShift}
            />
          ))}
      </section>
      <section>
        {volunteers.map((v) => (
          <article key={v}>
            {v}: {hoursByVolunteer[v]} hours
          </article>
        ))}
        <article className={styles.totalHours}>Total Hours: {totalHours}</article>
      </section>
      <ExportableList
        shifts={shifts}
        badgeOfHonorNames={badgeOfHonorNames}
        volunteers={volunteers}
        hoursByVolunteer={hoursByVolunteer}
      />
    </>
  );
};

const Main = () => {
  const [shifts, setShifts] = useState([]);

  const onAddShift = (shiftData) => {
    setShifts((prevShifts) => {
      const shift = { ...shiftData, id: crypto.randomUUID() };
      const newShifts = [...prevShifts, shift];

      return newShifts;
    });
  };

  const onDeleteShift = (idToDelete) => {
    setShifts((prevShifts) => {
      const newShifts = prevShifts.filter((shift) => shift.id != idToDelete);

      return newShifts;
    });
  };

  return (
    <main className={styles.main}>
      <VolunteerShiftEditor onAddShift={onAddShift} />
      <VolunteerShiftList shifts={shifts} onDeleteShift={onDeleteShift} />
    </main>
  );
};

export default Main;
