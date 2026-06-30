import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Clock, XCircle } from 'lucide-react';
import styles from './Icons.module.css';

// 🔥 FIREBASE
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase/firebase";

function StatsCardGroup() {
  const [bookings, setBookings] = useState([]);

  // 🔥 REAL-TIME LISTENER
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "bookings"), (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      setBookings(data);
    });

    return () => unsubscribe();
  }, []);

  // 🔥 NORMALIZER (IMPORTANT FIX)
  const normalize = (text) => (text || "").toLowerCase().trim();

  // 🔥 LIVE CALCULATIONS (FIXED)
  const totalCount = bookings.length;

  const confirmedCount = bookings.filter(
    b => normalize(b.status) === "confirmed"
  ).length;

  const pendingCount = bookings.filter(
    b => normalize(b.status) === "pending"
  ).length;

  const cancelledCount = bookings.filter(
    b => normalize(b.status) === "cancelled"
  ).length;

  // Dynamic stats
  const STATS_DATA = [
    {
      id: 1,
      count: totalCount,
      label: 'Total Bookings',
      percentage: '+12%',
      isPositive: true,
      Icon: Calendar,
      bgColor: '#2563eb'
    },
    {
      id: 2,
      count: confirmedCount,
      label: 'Confirmed',
      percentage: '+8%',
      isPositive: true,
      Icon: CheckCircle2,
      bgColor: '#00c853'
    },
    {
      id: 3,
      count: pendingCount,
      label: 'Pending',
      percentage: '-3%',
      isPositive: false,
      Icon: Clock,
      bgColor: '#ff9100'
    },
    {
      id: 4,
      count: cancelledCount,
      label: 'Cancelled',
      percentage: '-5%',
      isPositive: false,
      Icon: XCircle,
      bgColor: '#ff1744'
    }
  ];

  return (
    <div className={styles.gridContainer}>
      {STATS_DATA.map((item) => {
        const SelectedIcon = item.Icon;
        const trendClass = item.isPositive
          ? styles.positiveTrend
          : styles.negativeTrend;

        return (
          <div key={item.id} className={styles.card}>
            <div className={styles.cardTop}>
              <div
                className={styles.iconWrapper}
                style={{ backgroundColor: item.bgColor }}
              >
                <SelectedIcon size={20} strokeWidth={2.5} color="#ffffff" />
              </div>

              <span className={`${styles.percentage} ${trendClass}`}>
                {item.percentage}
              </span>
            </div>

            <div className={styles.cardBottom}>
              <h2 className={styles.count}>{item.count}</h2>
              <p className={styles.label}>{item.label}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default StatsCardGroup;