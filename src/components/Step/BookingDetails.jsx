import React, { useState } from 'react';
// import {useParams} from 'react-router-dom';
// import { doc, getDoc, updateDoc } from 'firebase/firestore';

import { 
  Building2, 
  PartyPopper, 
  Stethoscope, 
  Calendar as CalendarIcon, 
  Clock, 
  Users 
} from 'lucide-react';
import styles from './BookingDetails.module.css';

// 🔥 FIREBASE ADDED (ONLY ADDITION)
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../firebase/firebase";

export default function BookingDetails({ onNext, serviceType, serviceColor }) {
  // Real calendar state mechanics
  const [currentDate, setCurrentDate] = useState(new Date(2026, 5, 1)); 
  const [selectedDate, setSelectedDate] = useState(19); 
  const [selectedTime, setSelectedTime] = useState('15:00');
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    guests: 1,
    notes: ''
  });

  // Tracking if fields have been touched to show warnings intelligently
  const [touched, setTouched] = useState({
    fullName: false,
    email: false,
    date: false
  });

  const timeSlots = [
    '09:00', '10:00', '11:00',
    '12:00', '13:00', '14:00',
    '15:00', '16:00', '17:00',
    '18:00', '19:00', '20:00'
  ];

  const weekdays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const currentYear = currentDate.getFullYear();
  const currentMonthIndex = currentDate.getMonth();

  const totalDaysInMonth = new Date(currentYear, currentMonthIndex + 1, 0).getDate();
  const firstDayIndex = new Date(currentYear, currentMonthIndex, 1).getDay();
  const totalDaysInPrevMonth = new Date(currentYear, currentMonthIndex, 0).getDate();

  const calendarDays = [];

  for (let i = firstDayIndex - 1; i >= 0; i--) {
    calendarDays.push({ day: totalDaysInPrevMonth - i, isCurrentMonth: false });
  }
  for (let day = 1; day <= totalDaysInMonth; day++) {
    calendarDays.push({ day: day, isCurrentMonth: true });
  }
  const remainingSlots = 42 - calendarDays.length; 
  for (let day = 1; day <= remainingSlots; day++) {
    calendarDays.push({ day: day, isCurrentMonth: false });
  }

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonthIndex - 1, 1));
    setSelectedDate(null); 
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonthIndex + 1, 1));
    setSelectedDate(null);
  };

  const nameError = formData.fullName.trim() === '';
  const emailError = formData.email.trim() === '';
  const dateError = selectedDate === null;

  const isFormValid = !nameError && !emailError && !dateError;

  const handleBlur = (field) => {
    setTouched(prev => ({ ...prev, [field]: true }));
  };

  // 🔥 FIREBASE ADDED HERE (ONLY CHANGE)
  const handleSubmit = async () => {
    setTouched({ fullName: true, email: true, date: true });

    if (!isFormValid) return;

    const bookingData = {
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      guests: formData.guests,
      notes: formData.notes,
      serviceType: serviceType || 'Hotel Booking',
      date: `${currentYear}-${String(currentMonthIndex + 1).padStart(2, '0')}-${String(selectedDate).padStart(2, '0')}`,
      time: selectedTime,
      status: "pending",
      createdAt: new Date()
    };

    try {
      const docRef = await addDoc(collection(db, "bookings"), bookingData);

      console.log("Booking saved:", docRef.id);

      onNext({
        id: docRef.id,
        ...bookingData
      });

    } catch (error) {
      console.error("Firestore error:", error);
    }
  };

  const renderHeaderIcon = () => {
    if (serviceType === 'Event Booking') return <PartyPopper size={22} color="#ffffff" />;
    if (serviceType === 'Appointment') return <Stethoscope size={22} color="#ffffff" />;
    return <Building2 size={22} color="#ffffff" />;
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div 
          className={styles.brandIconWrapper}
          style={{ backgroundColor: serviceColor || '#2563eb' }}
        >
          {renderHeaderIcon()}
        </div>
        <h2 className={styles.headerTitle}>{serviceType || 'Hotel Booking'}</h2>
      </div>

      <hr className={styles.divider} />

      <div className={styles.mainGrid}>
        <div className={styles.section}>
          <div className={styles.labelGroup}>
            <CalendarIcon size={16} className={styles.labelIcon} />
            <span className={styles.sectionLabel}>Select Date</span>
          </div>

          <div className={styles.calendarCard}>
            <div className={styles.calendarNav}>
              <button type="button" onClick={handlePrevMonth} className={styles.navBtn}>&lt;</button>
              <span className={styles.currentMonth}>{months[currentMonthIndex]} {currentYear}</span>
              <button type="button" onClick={handleNextMonth} className={styles.navBtn}>&gt;</button>
            </div>

            <div className={styles.weekdaysGrid}>
              {weekdays.map(day => (
                <span key={day} className={styles.weekday}>{day}</span>
              ))}
            </div>

            <div className={styles.daysGrid}>
              {calendarDays.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`${styles.dayBtn} ${!item.isCurrentMonth ? styles.offsetDay : ''} ${item.isCurrentMonth && selectedDate === item.day ? styles.activeDay : ''}`}
                  onClick={() => {
                    if (item.isCurrentMonth) setSelectedDate(item.day);
                    setTouched(prev => ({ ...prev, date: true }));
                  }}
                >
                  {item.day}
                </button>
              ))}
            </div>
          </div>

          {touched.date && dateError && (
            <span className={styles.warningText}>Please select an active date</span>
          )}
        </div>

        <div className={styles.section}>
          <div className={styles.labelGroup}>
            <Clock size={16} className={styles.labelIcon} />
            <span className={styles.sectionLabel}>Select Time</span>
          </div>

          <div className={styles.timeGrid}>
            {timeSlots.map(time => (
              <button
                key={time}
                type="button"
                className={`${styles.timeBtn} ${selectedTime === time ? styles.activeTimeBtn : ''}`}
                onClick={() => setSelectedTime(time)}
              >
                {time}
              </button>
            ))}
          </div>

          <div className={styles.labelGroup} style={{ marginTop: '1.5rem' }}>
            <Users size={16} className={styles.labelIcon} />
            <span className={styles.sectionLabel}>Number of Guests</span>
          </div>

          <input
            type="number"
            min="1"
            value={formData.guests}
            className={styles.inputField}
            onChange={(e) => setFormData({ ...formData, guests: parseInt(e.target.value) || 1 })}
          />
        </div>
      </div>

      <div className={styles.formGridRow}>
        <div className={styles.inputWrapper}>
          <span className={styles.formInputLabel}>Full Name</span>
          <input 
            type="text"
            placeholder="John Smith" 
            className={`${styles.inputField} ${touched.fullName && nameError ? styles.inputFieldError : ''}`}
            value={formData.fullName}
            onBlur={() => handleBlur('fullName')}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
          />
          {touched.fullName && nameError && <span className={styles.warningText}>Full name is required</span>}
        </div>

        <div className={styles.inputWrapper}>
          <span className={styles.formInputLabel}>Email Address</span>
          <input 
            type="email"
            placeholder="john@example.com" 
            className={`${styles.inputField} ${touched.email && emailError ? styles.inputFieldError : ''}`}
            value={formData.email}
            onBlur={() => handleBlur('email')}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          {touched.email && emailError && <span className={styles.warningText}>Email address is required</span>}
        </div>
      </div>

      <div className={styles.inputWrapper} style={{ marginTop: '1.25rem' }}>
        <span className={styles.formInputLabel}>Additional Notes (Optional)</span>
        <textarea
          placeholder="Any special requests or requirements..."
          className={styles.textareaField}
          rows={4}
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
        />
      </div>

      <button 
        type="button" 
        className={`${styles.submitButton} ${!isFormValid ? styles.disabledBtn : ''}`} 
        onClick={handleSubmit}
      >
        Continue to Payment
      </button>
    </div>
  );
}