import React from 'react';
import { Building2, PartyPopper, Stethoscope } from 'lucide-react';
import styles from './ServiceSelection.module.css';

const SERVICES = [
  {
    id: 'hotel',
    title: 'Hotel Booking',
    description: 'Reserve a room for your stay',
    Icon: Building2,
    color: '#2563eb', // Vibrant Blue
  },
  {
    id: 'event',
    title: 'Event Booking',
    description: 'Book space for your event',
    Icon: PartyPopper,
    color: '#00c853', // Emerald Green
  },
  {
    id: 'appointment',
    title: 'Appointment',
    description: 'Schedule a consultation',
    Icon: Stethoscope,
    color: '#a855f7', // Purple Accent
  },
];

function ServiceSelection({ onNext }) {
  return (
    <div className={styles.servicesGrid}>
      {SERVICES.map((service) => {
        const IconComponent = service.Icon;
        return (
          <button
            key={service.id}
            type="button"
            className={styles.serviceCard}
            /* Pass both serviceType and serviceColor up to Book.jsx */
            onClick={() => onNext({ 
              service: service.id, 
              serviceType: service.title, 
              serviceColor: service.color 
            })}
          >
            <div 
              className={styles.iconContainer} 
              style={{ backgroundColor: service.color }}
            >
              <IconComponent size={24} color="#ffffff" strokeWidth={2} />
            </div>
            <div className={styles.content}>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDescription}>{service.description}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}

export default ServiceSelection;