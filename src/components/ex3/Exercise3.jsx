import { useState } from "react";
//import { ROLES } from "./constants";
import ShiftEditor from "./ShiftEditor";
import ShiftList from "./ShiftList";

const Exercise3 = () => {
  const [shifts, setShifts] = useState([]);

  const addShift = (newShift) => {
    newShift.id = crypto.randomUUID();
    setShifts((previousShifts) => {
      const newShifts = [...previousShifts, newShift];

      return newShifts;
    });
  };

  return (
    <>
      <ShiftEditor onAddShift={addShift} />
      <ShiftList shifts={shifts} />
    </>
  );
};

export default Exercise3;
