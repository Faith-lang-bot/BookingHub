import React from 'react';
import { Check } from 'lucide-react';
import styles from './Confirmation.module.css';

export default function Confirmation({ bookingData }) {
  // Grab the email address dynamically from prior step or use fallback string
  const userEmail = bookingData?.email || 'odhiambofith2004@gmail.com';
  // Grab an existing ID or use the target reference mock ID
  const bookingId = bookingData?.bookingId || 'tw4a26tt8';

  return (
    <div className={styles.container}>
      {/* Centered green circle badge wrapper layout */}
      <div className={styles.successIconWrapper}>
        <Check size={28} strokeWidth={3} className={styles.checkIcon} />
      </div>
      
      <h2 className={styles.title}>Booking Confirmed!</h2>
      <p className={styles.subtitle}>
        Your booking has been successfully confirmed. A confirmation email has been sent to{' '}
        <span className={styles.emailText}>{userEmail}</span>
      </p>
      
      {/* Highlighted Booking ID Badge Frame Container */}
      <div className={styles.idCard}>
        <span className={styles.idLabel}>Booking ID</span>
        <div className={styles.idValue}>{bookingId}</div>
      </div>

      {/* Button Row Controls */}
      <div className={styles.btnRow}>
        <button 
          type="button"
          className={styles.dashboardBtn} 
          onClick={() => window.location.href = '/'}
        >
          Back to Dashboard
        </button>
        <button 
          type="button"
          className={styles.calendarBtn} 
          onClick={() => console.log('Navigate to calendar view')}
        >
          View Calendar
        </button>
      </div>
    </div>
  );
}