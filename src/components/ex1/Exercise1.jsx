import ShowTracker from "./ShowTracker";
import ShowList from "./ShowList";
import { useState } from "react";

const Exercise1 = () => {
  const [shows, setShows] = useState([]);
  const [showToEdit, setShowToEdit] = useState(null);

  const addShow = (show) => {
    show.id = crypto.randomUUID();
    setShows((previousShows) => {
      const newShows = [...previousShows, show];

      return newShows;
    });
  };

  const editShow = (show) => {
    setShowToEdit(show);
  };

  const cancelEdit = () => {
    setShowToEdit(null);
  };

  const replaceShowData = (editedShow) => {
    editedShow.id = showToEdit.id;

    setShows((previousShows) => {
      const newShows = previousShows.map((show) => (show.id === showToEdit.id ? editedShow : show));

      return newShows;
    });

    setShowToEdit(null);
  };

  const deleteShow = (idToDelete) => {
    setShows((previousShows) => {
      const newShows = [...previousShows].filter((show) => show.id !== idToDelete);

      return newShows;
    });
  };

  const sortByDate = () => {
    setShows((previousShows) => {
      const newShows = [...previousShows].sort((showA, showB) => new Date(showA.date) - new Date(showB.date));

      return newShows;
    });
  };

  return (
    <>
      <section id="center">
        <ShowTracker
          key={showToEdit?.id ?? "new"}
          onAddShow={addShow}
          showToEdit={showToEdit}
          onEditShowData={replaceShowData}
          onCancelEdit={cancelEdit}
        />
        <ShowList shows={shows} onEditShow={editShow} onDeleteShow={deleteShow} onSortByDate={sortByDate} />
      </section>
      <section id="spacer"></section>
    </>
  );
};

export default Exercise1;
