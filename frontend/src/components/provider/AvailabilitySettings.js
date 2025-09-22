import React, { useState } from 'react';
//import './styles/AvailabilitySettings.css';

const AvailabilitySettings = () => {
  const [availability, setAvailability] = useState({
    Monday: { start: '09:00', end: '17:00', available: true },
    Tuesday: { start: '09:00', end: '17:00', available: true },
    Wednesday: { start: '09:00', end: '17:00', available: true },
    Thursday: { start: '09:00', end: '17:00', available: true },
    Friday: { start: '09:00', end: '17:00', available: true },
    Saturday: { start: '09:00', end: '17:00', available: false },
    Sunday: { start: '09:00', end: '17:00', available: false }
  });

  const handleChange = (day, field, value) => {
    setAvailability(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        [field]: value
      }
    }));
  };

  const handleToggle = (day) => {
    setAvailability(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        available: !prev[day].available
      }
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // This would typically call an API to save the availability
    console.log('Saving availability:', availability);
    alert('Availability settings saved!');
  };

  return (
    <div className="availability-settings">
      <h2>Set Your Availability</h2>
      <form onSubmit={handleSubmit}>
        {Object.entries(availability).map(([day, settings]) => (
          <div key={day} className="availability-day">
            <div className="day-toggle">
              <label>
                <input
                  type="checkbox"
                  checked={settings.available}
                  onChange={() => handleToggle(day)}
                />
                {day}
              </label>
            </div>
            {settings.available && (
              <div className="time-inputs">
                <div className="form-group">
                  <label>Start Time</label>
                  <input
                    type="time"
                    value={settings.start}
                    onChange={(e) => handleChange(day, 'start', e.target.value)}
                  />
                </div>
                <span>to</span>
                <div className="form-group">
                  <label>End Time</label>
                  <input
                    type="time"
                    value={settings.end}
                    onChange={(e) => handleChange(day, 'end', e.target.value)}
                  />
                </div>
              </div>
            )}
          </div>
        ))}
        <button type="submit" className="btn btn-primary">
          Save Availability
        </button>
      </form>
    </div>
  );
};

export default AvailabilitySettings;