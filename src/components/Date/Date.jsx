import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Filter } from 'lucide-react';
import styles from './Date.module.css';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

function DateComponent() {
  // Initialize to June 2026 to match screenshot context exactly
  const [currentDate, setCurrentDate] = useState(new Date(2026, 5, 1));
  const [selectedDate, setSelectedDate] = useState(19); // Default June 19th selection
  const [activeFilter, setActiveFilter] = useState('All');

  const currentYear = currentDate.getFullYear();
  const currentMonthIndex = currentDate.getMonth();

  // --- AUTOMATED CALENDAR MATRIX MATH ---
  const totalDaysInMonth = new Date(currentYear, currentMonthIndex + 1, 0).getDate();
  const firstDayIndex = new Date(currentYear, currentMonthIndex, 1).getDay();

  const calendarSlots = [];

  // 1. Generate padding cells for empty prefix days
  for (let i = 0; i < firstDayIndex; i++) {
    calendarSlots.push({ isBlank: true, id: `empty-${i}` });
  }

  // 2. Generate active numeric day nodes
  for (let day = 1; day <= totalDaysInMonth; day++) {
    calendarSlots.push({ isBlank: false, value: day });
  }

  // --- CORE SYSTEM CONTROLS ---
  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonthIndex - 1, 1));
    setSelectedDate(null); // Clear selected state on month change safely
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonthIndex + 1, 1));
    setSelectedDate(null);
  };

  const handleSetToday = () => {
    const today = new Date();
    setCurrentDate(new Date(today.getFullYear(), today.getMonth(), 1));
    setSelectedDate(today.getDate());
  };

  return (
    <div className={styles.mainWrapper}>
      {/* Main Interactive Calendar Card Section */}
      <div className={styles.calendarCard}>
        
        {/* Dynamic Nav Header Bar */}
        <div className={styles.header}>
          <h2 className={styles.monthTitle}>
            {MONTHS[currentMonthIndex]} {currentYear}
          </h2>
          <div className={styles.nav}>
            <button type="button" onClick={handlePrevMonth} className={styles.navArrow} aria-label="Previous Month">
              <ChevronLeft size={18} />
            </button>
            <button type="button" onClick={handleSetToday} className={styles.todayBtn}>
              Today
            </button>
            <button type="button" onClick={handleNextMonth} className={styles.navArrow} aria-label="Next Month">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Dynamic Filter Layout Block */}
        <div className={styles.filterBar}>
          <div className={styles.filterGroupLabel}>
            <Filter size={14} className={styles.filterIcon} />
            <span className={styles.filterLabel}>Filter:</span>
          </div>
          <div className={styles.filterButtons}>
            {['All', 'Hotel', 'Event', 'Appointment'].map((filter) => (
              <button
                key={filter}
                type="button"
                className={`${styles.filterBtn} ${
                  activeFilter === filter 
                    ? styles[`active${filter}`] || styles.activeFilterDefault 
                    : ''
                }`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Calendar Matrix Grid Layout */}
        <div className={styles.grid}>
          {DAYS.map((day) => (
            <div key={day} className={styles.dayName}>{day}</div>
          ))}
          
          {calendarSlots.map((slot, idx) => {
            if (slot.isBlank) {
              return <div key={slot.id} className={styles.emptyCell} />;
            }

            const isSelected = selectedDate === slot.value;
            return (
              <button
                key={idx}
                type="button"
                className={`${styles.dateCell} ${isSelected ? styles.selectedDate : ''}`}
                onClick={() => setSelectedDate(slot.value)}
              >
                {slot.value}
              </button>
            );
          })}
        </div>

        {/* Visual Categorization Legends */}
        <div className={styles.footer}>
          <span className={styles.legendLabel}>Legend:</span>
          <div className={styles.legendItem}>
            <span className={styles.dot} style={{ backgroundColor: '#2563eb' }} /> Hotel
          </div>
          <div className={styles.legendItem}>
            <span className={styles.dot} style={{ backgroundColor: '#00c853' }} /> Event
          </div>
          <div className={styles.legendItem}>
            <span className={styles.dot} style={{ backgroundColor: '#a855f7' }} /> Appointment
          </div>
        </div>
      </div>

      {/* Booking Inspector Sidebar Details Section */}
      <div className={styles.sidebarCard}>
        <h3 className={styles.sidebarTitle}>Select a date</h3>
        <p className={styles.sidebarSubtitle}>
          {selectedDate 
            ? `Viewing schedule listings for ${MONTHS[currentMonthIndex]} ${selectedDate}, ${currentYear}`
            : 'Click on a date to view bookings'
          }
        </p>
      </div>
    </div>
  );
}

export default DateComponent;