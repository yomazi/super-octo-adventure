// level 1: 22 minutes
// level 2: 21 minutes
// level 3: 27 minutes
// level 4: 20 minutes

import styles from "./Exercise6.module.css";
import { useState } from "react";

const MS_PER_DAY = 1000 * 60 * 60 * 24;

const calculateDaysAgo = (dateToCompare) => {
  const daysAgo = (Date.now() - new Date(dateToCompare).getTime()) / MS_PER_DAY;

  return daysAgo;
};
const isOlderThan30Days = (itemDate) => {
  const daysAgo = calculateDaysAgo(itemDate);
  return daysAgo > 30;
};

const isOlderThan7Days = (claimedDate) => {
  if (claimedDate) {
    const daysAgo = calculateDaysAgo(claimedDate);
    console.log(`${claimedDate} is ${daysAgo} days ago from today, ${Date.now()}. Returning ${daysAgo > 7}`);
    return daysAgo > 7;
  }
  return false;
};

const ItemEditor = ({ onAddItem }) => {
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleClick = () => {
    if (!description.length || !location.length || !date.length) {
      setErrorMessage("all fields are required.");
      return;
    }

    setErrorMessage("");
    const item = { description, location, date, claimed: false, id: crypto.randomUUID() };

    setDescription("");
    setLocation("");
    setDate("");

    onAddItem(item);
  };

  return (
    <>
      <section className={styles.itemEditor}>
        <article className={styles.formField}>
          <label htmlFor="description">Description: </label>
          <input type="text" id="description" value={description} onChange={(e) => setDescription(e.target.value)} />
        </article>
        <article className={styles.formField}>
          <label htmlFor="location">Location Found: </label>
          <input type="text" id="location" value={location} onChange={(e) => setLocation(e.target.value)} />
        </article>
        <article className={styles.formField}>
          <label htmlFor="date">Date Found: </label>
          <input type="date" id="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </article>
        <button onClick={handleClick}>Save</button>
      </section>
      <section className={styles.errorMessage}>{errorMessage}</section>
    </>
  );
};

const Item = ({ itemData, onClaim, onUnarchive, onDelete }) => {
  const [isClaiming, setIsClaiming] = useState(false);
  const [claimedBy, setClaimedBy] = useState("");

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      setIsClaiming(false);
      const id = itemData.id;

      onClaim(id, claimedBy);
    }
  };

  const handleClaim = () => {
    setIsClaiming(true);
  };

  const handleUnarchive = () => {
    onUnarchive(itemData.id);
  };

  const handleDelete = () => {
    const id = itemData.id;

    onDelete(id);
  };

  const status = itemData.claimed ? claimedBy : "Unclaimed";

  const isOld = isOlderThan30Days(itemData.date);

  return (
    <article className={styles.item}>
      <div className={styles.description}>{itemData.description}</div>
      <div className={styles.location}>{itemData.location}</div>
      <div className={`${styles.date} ${isOld ? styles.oldDate : ""}`}>{itemData.date}</div>
      <div className={itemData.claimed ? `${styles.claimed}` : `${styles.unclaimed}`}>
        {isClaiming ? (
          <input
            type="text"
            id="name"
            value={claimedBy}
            onKeyDown={handleKeyDown}
            onChange={(e) => setClaimedBy(e.target.value)}
          />
        ) : (
          status
        )}
      </div>
      {onClaim && (
        <button onClick={handleClaim} disabled={itemData.claimed}>
          Claim
        </button>
      )}
      {onUnarchive && <button onClick={handleUnarchive}>Unarchive</button>}
      <button onClick={handleDelete}>Delete</button>
    </article>
  );
};

const ItemList = ({ items, onClaimItem, onUnarchiveItem, onDeleteItem }) => {
  const [filterBy, setFilterBy] = useState("none");
  const [sortBy, setSortBy] = useState("none");
  const [sortDirection, setSortDirection] = useState("ascending");

  const unclaimedItems = items.filter((item) => item.claimed == false);

  let filteredItems = items;

  if (filterBy == "claimed") {
    filteredItems = items.filter((item) => item.claimed == true);
  } else if (filterBy == "unclaimed") {
    filteredItems = unclaimedItems;
  }

  let sortedItems = filteredItems;

  if (sortBy != "none") {
    const asc = sortDirection === "ascending";
    sortedItems = [...filteredItems].sort((itemA, itemB) => {
      const result = String(itemA[sortBy]).localeCompare(String(itemB[sortBy]));
      return asc ? result : -result;
    });
  }

  const finalFilteredItems = sortedItems.filter((item) => !item.claimed || !isOlderThan7Days(item.claimedDate));
  const archivedItems = items.filter((item) => item.claimed && isOlderThan7Days(item.claimedDate));

  return (
    <>
      <section className={styles.itemListSortFilter}>
        <article>
          <label htmlFor="filterBy">Filter By:</label>
          <select value={filterBy} onChange={(e) => setFilterBy(e.target.value)}>
            <option value="none">No Filter</option>
            <option value="claimed">Claimed Items Only</option>
            <option value="unclaimed">Unclaimed Items Only</option>
          </select>
        </article>
        <article>
          <label htmlFor="sortBy">Sort By:</label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="none">No Filter</option>
            <option value="description">Item Description</option>
            <option value="location">Location Found</option>
            <option value="date">Date Found</option>
          </select>
          <label htmlFor="sortDirection">Sort Direction:</label>
          <select value={sortDirection} onChange={(e) => setSortDirection(e.target.value)}>
            <option value="ascending">Ascending</option>
            <option value="descending">Descending</option>
          </select>
        </article>
      </section>
      <section className={styles.itemList}>
        {!finalFilteredItems.length && <div>No items in lost & found.</div>}
        {!!finalFilteredItems.length &&
          finalFilteredItems.map((item) => (
            <Item key={item.id} itemData={item} onClaim={onClaimItem} onDelete={onDeleteItem} />
          ))}
      </section>
      <section className={styles.itemCounts}>
        Unclaimed items: <strong>{unclaimedItems.length}</strong>
      </section>
      <section className={styles.archivedItems}>
        {!archivedItems.length && <div>No archived items.</div>}
        {!!archivedItems.length &&
          archivedItems.map((item) => (
            <Item key={item.id} itemData={item} onUnarchive={onUnarchiveItem} onDelete={onDeleteItem} />
          ))}
      </section>
    </>
  );
};

const Exercise6 = () => {
  const [items, setItems] = useState([]);

  const onAddItem = (newItem) => {
    setItems((previousItems) => {
      const newItems = [...previousItems, newItem];

      return newItems;
    });
  };

  const onDeleteItem = (idToDelete) => {
    setItems((previousItems) => {
      const newItems = previousItems.filter((item) => item.id != idToDelete);

      return newItems;
    });
  };

  const onClaimItem = (idToClaim, claimedBy) => {
    setItems((previousItems) => {
      const newItems = previousItems.map((item) =>
        item.id === idToClaim ? { ...item, claimed: true, claimedBy: claimedBy, claimedDate: item.date } : item,
      );

      return newItems;
    });
  };

  const onUnarchiveItem = (idToUnarchive) => {
    setItems((previousItems) => {
      const newItems = previousItems.map((item) =>
        item.id === idToUnarchive ? { ...item, claimedDate: Date.now() } : item,
      );

      return newItems;
    });
  };

  return (
    <main className={styles.main}>
      <ItemEditor onAddItem={onAddItem} />
      <ItemList items={items} onClaimItem={onClaimItem} onUnarchiveItem={onUnarchiveItem} onDeleteItem={onDeleteItem} />
    </main>
  );
};

export default Exercise6;
