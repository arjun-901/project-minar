import { useState } from "react";

function CalendarPicker({ date, setDate }) {
  const [day, setDay] = useState("");

  const handleDateChange = (e) => {
    setDate(e.target.value);
    const selected = new Date(e.target.value);
    const options = { weekday: "long" };
    setDay(selected.toLocaleDateString("en-US", options));
  };

  return (
    <div style={{ marginTop: "10px", marginBottom: "20px" }}>
      <h3>Select Date</h3>
      <input type="date" value={date} onChange={handleDateChange} />
      {day && <p>Day: {day}</p>}
    </div>
  );
}

export default CalendarPicker;