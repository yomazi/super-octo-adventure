// phase 1: 25 minutes
// phase 2: 20 minutes
// phase 3: 22 minutes
// phase 4: 30 minutes, didn't finish

import styles from "./Exercise5.module.css";
import { useState } from "react";

const STATION = {
  DOOR: "Door",
  BAR: "Bar",
  MERCH: "Merch",
  BACKSTAGE: "Backstage",
};

const CAPACITY_LIMITS = {
  Door: 2,
  Bar: 2,
  Merch: 1,
  Backstage: 1,
};

const getCounts = (checkins) => {
  const counts = {};
  Object.values(STATION).forEach((station) => (counts[station] = 0));

  checkins.forEach((checkin) => {
    counts[checkin.station]++;
  });

  return counts;
};

const CheckInForm = ({ onAddCheckin, checkins, checkinToEdit, onSaveEditedCheckin, onAddToWaitList }) => {
  const [name, setName] = useState(checkinToEdit ? checkinToEdit.name : "");
  const [station, setStation] = useState(checkinToEdit ? checkinToEdit.station : STATION.DOOR);
  const [errorMessage, setErrorMessage] = useState("");

  const counts = getCounts(checkins);

  const handleEdit = () => {
    const hasStationChanged = station != checkinToEdit.station;
    const stationOverloaded = hasStationChanged && counts[station] >= CAPACITY_LIMITS[station];

    if (name == "") {
      setErrorMessage("You gotta give your name!");
      return;
    }

    if (stationOverloaded) {
      setErrorMessage(`Don't need anyone else at ${station}`);
      return;
    }

    setErrorMessage("");

    const editedCheckin = { ...checkinToEdit, name, station };

    onSaveEditedCheckin(editedCheckin.id, editedCheckin);
  };

  const handleAdd = () => {
    const stationOverloaded = counts[station] >= CAPACITY_LIMITS[station];

    if (name == "") {
      setErrorMessage("You gotta give your name!");
      return;
    }

    const checkInData = { name, station, id: crypto.randomUUID() };

    if (stationOverloaded) {
      setErrorMessage(`${name} added to wait list for ${station}!`);
      onAddToWaitList(checkInData);
      return;
    }

    setErrorMessage("");

    onAddCheckin(checkInData);
    setName("");
    setStation(STATION.DOOR);
  };
  return (
    <>
      <section className={styles.checkInForm}>
        <article className={styles.formField}>
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} />
        </article>
        <article className={styles.formField}>
          <label htmlFor="station">Station:</label>
          <select id="station" value={station} onChange={(e) => setStation(e.target.value)}>
            {Object.keys(STATION).map((stationKey) => (
              <option key={stationKey} value={STATION[stationKey]}>
                {STATION[stationKey]}
              </option>
            ))}
          </select>
        </article>
      </section>
      <section className={styles.controls}>
        <div className={styles.checkInError}>{errorMessage}</div>
        {checkinToEdit ? (
          <button onClick={handleEdit}>Save Changes</button>
        ) : (
          <button onClick={handleAdd}>Check In</button>
        )}
      </section>
    </>
  );
};

const CheckIn = ({ checkinData, onDelete, onEdit }) => {
  const handleEdit = () => {
    onEdit(checkinData);
  };

  const handleDelete = () => {
    const id = checkinData.id;

    onDelete(id);
  };

  return (
    <article className={styles.checkin}>
      <div className={styles.name}>{checkinData.name}</div>
      <div className={styles.station}>{checkinData.station}</div>
      <button className={styles.deleteButton} onClick={handleEdit}>
        Edit
      </button>
      <button className={styles.deleteButton} onClick={handleDelete}>
        Delete
      </button>
    </article>
  );
};

const WaitList = ({ waitList, station }) => {
  console.log(waitList);
  if (!waitList[station] || !waitList[station].length) {
    return <></>;
  }

  const stationWaitListNames = waitList[station].map((waitListItem) => waitListItem.name);
  const stationWaitListString = stationWaitListNames.join(", ");

  return (
    <>
      <div>
        <span>Waiting List: </span>
        <span>{stationWaitListString}</span>
      </div>
    </>
  );
};

const CheckInList = ({ checkins, onEditCheckin, onDeleteCheckin, waitLists }) => {
  const groupByStation = () => {
    const groups = {};

    Object.values(STATION).forEach((station) => (groups[station] = []));
    checkins.forEach((checkin) => groups[checkin.station].push(checkin));

    return groups;
  };

  const groups = groupByStation(checkins);

  return (
    <>
      {Object.keys(groups).map((station) => (
        <section className={styles.checkInList}>
          {!groups[station].length && (
            <div>
              <strong>{station}</strong>: nobody has checked in.
            </div>
          )}
          {groups[station].forEach(checkinData)}
          {groups[station].length > 0 &&
            groups[station].map((checkinData) => (
              <>
                <CheckIn
                  key={checkinData.id}
                  checkinData={checkinData}
                  onEdit={onEditCheckin}
                  onDelete={onDeleteCheckin}
                />
                <WaitList waitList={waitLists} station={station} />
              </>
            ))}
        </section>
      ))}
    </>
  );
};

const CheckInCounter = ({ checkins }) => {
  const counts = getCounts(checkins);

  return (
    <section className={styles.checkInCounter}>
      {Object.values(STATION).map((station) => (
        <article className={styles.countValue} key={station}>
          <div>{station}:</div>
          <div>{counts[station]}</div>
        </article>
      ))}
      <article className={styles.countValue}>
        <div>
          <strong>Total:</strong>
        </div>
        <div>
          <strong>{checkins.length}</strong>
        </div>
      </article>
    </section>
  );
};

const Exercise5 = () => {
  const [checkins, setCheckins] = useState([]);
  const [checkinToEdit, setCheckinToEdit] = useState(null);
  const [waitLists, setWaitLists] = useState([]);

  const onAddCheckin = (checkInData) => {
    setCheckins((previousCheckins) => {
      const newCheckins = [...previousCheckins, checkInData];

      return newCheckins;
    });
  };

  const onEditCheckin = (checkin) => {
    setCheckinToEdit(checkin);
  };

  const onSaveEditedCheckin = (id, updatedData) => {
    setCheckins((previousCheckins) =>
      previousCheckins.map((checkin) => (checkin.id === id ? { ...checkin, ...updatedData } : checkin)),
    );

    setCheckinToEdit(null);
  };

  const onDeleteCheckin = (idToDelete) => {
    setCheckins((previousCheckins) => {
      const newCheckins = previousCheckins.filter((checkin) => checkin.id != idToDelete);

      return newCheckins;
    });
  };

  const onAddToWaitList = (checkInData) => {
    console.log(waitLists);
    setWaitLists((previousWaitLists) => {
      const newWaitLists = [...previousWaitLists];
      const station = checkInData.station;

      const existingList = previousWaitLists[station] || [];

      newWaitLists[station] = [...existingList, checkInData];

      return newWaitLists;
    });
  };

  return (
    <main>
      <CheckInForm
        key={checkinToEdit ? checkinToEdit.id : "new"}
        onAddCheckin={onAddCheckin}
        checkins={checkins}
        checkinToEdit={checkinToEdit}
        onSaveEditedCheckin={onSaveEditedCheckin}
        onAddToWaitList={onAddToWaitList}
      />
      <CheckInList
        checkins={checkins}
        onEditCheckin={onEditCheckin}
        onDeleteCheckin={onDeleteCheckin}
        waitLists={waitLists}
      />
      <CheckInCounter checkins={checkins} />
    </main>
  );
};

export default Exercise5;
