import WaitListItemEditor from "./WaitListItemEditor";
import WaitList from "./WaitList";

import { useState } from "react";

const Exercise4 = () => {
  const [waitList, setWaitList] = useState([]);

  const onAddWaitListItem = (waitListItemData) => {
    const newWaitListItem = { ...waitListItemData, id: crypto.randomUUID() };

    setWaitList((previousWaitList) => {
      const newWaitList = [...previousWaitList, newWaitListItem];

      return newWaitList;
    });
  };

  const onDeleteWaitListItem = (idToDelete) => {
    setWaitList((previousWaitList) => {
      const newWaitList = previousWaitList.filter((waitListItem) => waitListItem.id != idToDelete);

      return newWaitList;
    });
  };

  return (
    <main>
      <WaitListItemEditor onAddWaitListItem={onAddWaitListItem} />
      <WaitList waitListItems={waitList} onDeleteWaitListItem={onDeleteWaitListItem} />
    </main>
  );
};

export default Exercise4;
