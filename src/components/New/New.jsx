import React, { useEffect, useState } from 'react';
import { CalendarDays } from 'lucide-react';
import styles from './New.module.css';
import { NavLink } from 'react-router';

// Firebase
import {
  collection,
  onSnapshot,
  doc,
  updateDoc
} from 'firebase/firestore';
import { db } from '../../firebase/firebase';

function New() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, 'bookings'),
      (snapshot) => {
        const data = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        setBookings(data);
      }
    );

    return () => unsubscribe();
  }, []);

  const cancelBooking = async (bookingId) => {
    try {
      await updateDoc(
        doc(db, 'bookings', bookingId),
        {
          status: 'cancelled'
        }
      );
    } catch (error) {
      console.error(error);
    }
  };

  const activeBookings = bookings.filter((booking) => {
    const status = (booking.status || '').toLowerCase().trim();

    return (
      status === 'pending' ||
      status === 'confirmed'
    );
  });

  return (
    <div className={styles.container}>
      {/* Header Section */}
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>Upcoming Bookings</h2>
          <p className={styles.subtitle}>
            Your next scheduled bookings
          </p>
        </div>

        <NavLink
          to="/calendar"
          className={styles.viewAllBtn}
        >
          View All
        </NavLink>
      </div>

      {activeBookings.length === 0 ? (
        <div className={styles.emptyState}>
          <CalendarDays
            size={48}
            className={styles.icon}
          />

          <p className={styles.message}>
            No upcoming bookings
          </p>

          <NavLink
            to="/booking"
            className={styles.createBtn}
          >
            + Create your first booking
          </NavLink>
        </div>
      ) : (
        <div>
          {activeBookings.slice(0, 5).map((booking) => (
            <div
              key={booking.id}
              style={{
                padding: '16px',
                borderBottom: '1px solid #eee'
              }}
            >
              <h4>
                {booking.serviceType || booking.service}
              </h4>

              <p>
                {booking.date} • {booking.time}
              </p>

              <p>
                {booking.fullName}
              </p>

              <p>
                Status:{' '}
                <strong>
                  {booking.status}
                </strong>
              </p>

              <div
                style={{
                  display: 'flex',
                  gap: '10px',
                  marginTop: '10px'
                }}
              >
                <NavLink
                  to={`/edit-booking/${booking.id}`}
                  className={styles.viewAllBtn}
                >
                  Edit
                </NavLink>

                <button
                  onClick={() =>
                    cancelBooking(booking.id)
                  }
                  className={styles.createBtn}
                >
                  Cancel
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default New;