import React from 'react';
import { Building2, PartyPopper, Stethoscope, ArrowRight } from 'lucide-react';
import styles from './Event.module.css';
import { NavLink } from 'react-router';

const CARD_DATA = [
  { id: 1, title: 'Book Hotel', desc: 'Reserve a room for your guests', Icon: Building2, color: '#2563eb' },
  { id: 2, title: 'Book Event', desc: 'Schedule your special event', Icon: PartyPopper, color: '#00c853' },
  { id: 3, title: 'Book Appointment', desc: 'Schedule a consultation', Icon: Stethoscope, color: '#9333ea' }
];

function BookingCards() {
  return (
    <div className={styles.cardGrid}>
      {CARD_DATA.map((item) => {
        // Assigning to a Capitalized variable satisfies React's component rules
        // and keeps the linter happy by explicitly using the variable.
        const CardIcon = item.Icon; 

        return (
          <div 
            key={item.id} 
            className={styles.card} 
            style={{ backgroundColor: item.color }}
          >
            <div className={styles.iconBox}>
              <CardIcon size={28} color="#ffffff" />
            </div>
            <div className={styles.textGroup}>
              <h3 className={styles.title}>{item.title}</h3>
              <p className={styles.desc}>{item.desc}</p>
            </div>
            <div className={styles.arrow}>
              <NavLink to="/booking">
                <ArrowRight size={20} color="#ffffff" />
              </NavLink>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default BookingCards;