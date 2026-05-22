import React, { useState, useEffect } from 'react';

export default function CalendarBooking({ onSelect }) {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [dates, setDates] = useState([]);

  // Generate next 7 active business days (excluding Sunday)
  useEffect(() => {
    const activeDates = [];
    let current = new Date();
    // Start from tomorrow
    current.setDate(current.getDate() + 1);

    while (activeDates.length < 7) {
      // Exclude Sunday (day 0)
      if (current.getDay() !== 0) {
        activeDates.push(new Date(current));
      }
      current.setDate(current.getDate() + 1);
    }
    setDates(activeDates);
    // Auto-select first date
    setSelectedDate(activeDates[0]);
  }, []);

  const timeSlots = {
    Morning: ['09:00 AM', '10:30 AM', '11:30 AM'],
    Afternoon: ['01:30 PM', '03:00 PM', '04:30 PM'],
    Evening: ['06:00 PM', '07:00 PM']
  };

  const formatDateLabel = (date) => {
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  const handleDateClick = (date) => {
    setSelectedDate(date);
    setSelectedTime(null); // Reset time selection on date change
    if (onSelect) {
      onSelect({ date: date, time: null });
    }
  };

  const handleTimeClick = (time) => {
    setSelectedTime(time);
    if (onSelect) {
      onSelect({ date: selectedDate, time: time });
    }
  };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", width: '100%', display: 'flex', flexDirection: 'column', gap: '25px' }}>
      
      {/* Date Selector Grid */}
      <div>
        <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1.5px', color: 'rgba(255,255,255,0.4)', marginBottom: '12px' }}>
          Select Date
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(80px, 1fr))', gap: '10px' }}>
          {dates.map((date, idx) => {
            const isSelected = selectedDate && date.toDateString() === selectedDate.toDateString();
            return (
              <div
                key={idx}
                onClick={() => handleDateClick(date)}
                style={{
                  padding: '12px 8px',
                  borderRadius: '12px',
                  border: isSelected ? '1px solid #c5a386' : '1px solid rgba(255,255,255,0.1)',
                  backgroundColor: isSelected ? 'rgba(197, 163, 134, 0.15)' : 'rgba(255,255,255,0.02)',
                  color: isSelected ? '#ffffff' : 'rgba(255,255,255,0.8)',
                  cursor: 'pointer',
                  textAlign: 'center',
                  transition: 'all 0.3s ease',
                  userSelect: 'none'
                }}
              >
                <div style={{ fontSize: '10px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px', opacity: 0.6, marginBottom: '4px' }}>
                  {date.toLocaleDateString('en-US', { weekday: 'short' })}
                </div>
                <div style={{ fontSize: '18px', fontWeight: '500', fontFamily: "'Playfair Display', serif" }}>
                  {date.getDate()}
                </div>
                <div style={{ fontSize: '9px', opacity: 0.5, marginTop: '2px' }}>
                  {date.toLocaleDateString('en-US', { month: 'short' })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Time Slot Selector */}
      {selectedDate && (
        <div>
          <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1.5px', color: 'rgba(255,255,255,0.4)', marginBottom: '12px' }}>
            Select Preferred Time ({formatDateLabel(selectedDate)})
          </label>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {Object.entries(timeSlots).map(([period, slots]) => (
              <div key={period} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span style={{ fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', color: '#c5a386', opacity: 0.8 }}>
                  {period}
                </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  {slots.map((slot) => {
                    const isSelected = selectedTime === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => handleTimeClick(slot)}
                        style={{
                          padding: '10px 18px',
                          borderRadius: '30px',
                          border: isSelected ? '1px solid #ffffff' : '1px solid rgba(255,255,255,0.1)',
                          backgroundColor: isSelected ? '#ffffff' : 'transparent',
                          color: isSelected ? '#23242c' : 'rgba(255,255,255,0.8)',
                          fontSize: '13px',
                          fontWeight: '500',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          outline: 'none'
                        }}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
