import styles from "./Exercise8.module.css";
import { useState, useEffect, useRef } from "react";

const Cell = ({ cssClass, type, value, onChange }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isInvalid, setIsInvalid] = useState(false);

  const [editingValue, setEditingValue] = useState(value);
  const inputRef = useRef(null);
  const toggleEditingOn = () => {
    setIsEditing(true);
  };

  const isValid = () => {
    switch (type) {
      case "text":
        return editingValue.length > 0;
      case "number":
        return editingValue > 0;
      default:
        return false;
    }
  };

  const handleBlur = (e) => {
    const validationResult = isValid();
    setIsInvalid(!validationResult);
    setIsEditing(false);
    onChange(e.target.value);
  };

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
    }
  }, [isEditing]);

  const divClassName = isInvalid ? `${styles.item} ${cssClass} ${styles.invalid}` : `${styles.item} ${cssClass}`;

  return (
    <div onClick={toggleEditingOn} className={divClassName} tabIndex={0}>
      {isEditing ? (
        <input
          ref={inputRef}
          type={type}
          value={editingValue}
          onBlur={handleBlur}
          onChange={(e) => setEditingValue(e.target.value)}
        />
      ) : (
        value
      )}
    </div>
  );
};

const Item = ({ itemData }) => {
  const [name, setName] = useState(itemData.name);
  const [price, setPrice] = useState(itemData.price);
  const [quantity, setQuantity] = useState(itemData.quantity);

  return (
    <article className={styles.item}>
      <Cell cssClass={styles.name} type="text" id="name" value={name} onChange={(value) => setName(value)} />
      <Cell cssClass={styles.price} type="number" id="price" value={price} onChange={(value) => setPrice(value)} />
      <Cell
        cssClass={styles.quantity}
        type="number"
        id="quantity"
        value={quantity}
        onChange={(value) => setQuantity(value)}
      />
    </article>
  );
};
const MerchList = () => {
  const [items, setItems] = useState([]);
  const [isAddingRow, setIsAddingRow] = useState(false);

  const handleAddEditingRow = () => {
    setIsAddingRow(true);
  };

  const onAddItem = (itemData) => {
    const item = { ...itemData, id: crypto.randomUUID() };

    setItems((prevItems) => {
      const newItems = [...prevItems, item];

      return newItems;
    });

    setIsAddingRow(false);
  };
  return (
    <>
      <section className={styles.merchList}>
        {!items.length && <article>No items in merch list.</article>}
        {items.length > 0 && items.map((itemData) => <Item itemData={itemData} />)}
        {isAddingRow && <Item itemData={{ name: "new item", price: 0.0, quantity: 1 }} onComplete={onAddItem} />}
      </section>
      <section>
        <button onClick={handleAddEditingRow}>Add Row</button>
      </section>
    </>
  );
};

const Exercise8 = () => {
  return (
    <main>
      <MerchList />
    </main>
  );
};

export default Exercise8;
