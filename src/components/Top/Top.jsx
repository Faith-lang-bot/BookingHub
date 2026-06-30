import React from 'react';
import styles from './Top.module.css';

function Top() {
  return (
    <div className={styles.banner}>
      <h1 className={styles.title}>Calendar View</h1>
      <p className={styles.subtitle}>Manage your bookings at a glance</p>
    </div>
  );
}

export default Top;