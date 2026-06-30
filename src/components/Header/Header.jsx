import React from 'react';
import styles from './Header.module.css';
import { NavLink } from 'react-router';

function Header() {
  return (
    <div className={styles.headerContainer}>
      <div className={styles.textGroup}>
        <h1 className={styles.title}>Dashboard</h1>
        <p className={styles.subtitle}>Welcome back! Here's what's happening today.</p>
      </div>
      
      <NavLink to="/booking" className={styles.bookingBtn}>
        <span className={styles.plusIcon}>+</span> New Booking
      </NavLink>
    </div>
  );
}

export default Header;