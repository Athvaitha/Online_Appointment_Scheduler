import React, { useState } from "react";

const RescheduleModal = ({ onClose, onConfirm }) => {
  const [newDate, setNewDate] = useState("");

  return (
    <div className="modal">
      <div className="modal-content">
        <h3>Reschedule Appointment</h3>
        <input
          type="date"
          value={newDate}
          onChange={(e) => setNewDate(e.target.value)}
        />
        <button onClick={() => onConfirm(newDate)}>Confirm</button>
        <button onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
};

export default RescheduleModal;
