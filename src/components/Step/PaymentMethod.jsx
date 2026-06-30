import React, { useState } from 'react';
import { CreditCard } from 'lucide-react';
import styles from './PaymentMethod.module.css';

export default function PaymentMethod({ onNext, bookingData }) {
  const [method, setMethod] = useState('stripe');

  // Format date cleanly for summary display
  const formatDate = (dateStr) => {
    if (!dateStr) return 'Jul 10, 2026';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>Payment Information</h2>
        <p className={styles.subtitle}>Choose your preferred payment method</p>
      </div>

      {/* Booking Summary Box matching image_4a683f.png */}
      <div className={styles.summaryCard}>
        <h3 className={styles.summaryTitle}>Booking Summary</h3>
        <div className={styles.summaryRow}>
          <span className={styles.label}>Service:</span>
          <span className={styles.value}>{bookingData?.service ? bookingData.service.charAt(0).toUpperCase() + bookingData.service.slice(1) : 'Hotel'}</span>
        </div>
        <div className={styles.summaryRow}>
          <span className={styles.label}>Date:</span>
          <span className={styles.value}>{formatDate(bookingData?.date)}</span>
        </div>
        <div className={styles.summaryRow}>
          <span className={styles.label}>Time:</span>
          <span className={styles.value}>{bookingData?.time || '15:00'}</span>
        </div>
        <div className={styles.summaryRow}>
          <span className={styles.label}>Guests:</span>
          <span className={styles.value}>{bookingData?.guests || 1}</span>
        </div>
        <hr className={styles.cardDivider} />
        <div className={`${styles.summaryRow} ${styles.totalRow}`}>
          <span className={styles.totalLabel}>Total:</span>
          <span className={styles.totalValue}>$99.00</span>
        </div>
      </div>

      {/* Payment Selection Options */}
      <div className={styles.optionsStack}>
        <button
          type="button"
          className={`${styles.optionBtn} ${method === 'stripe' ? styles.activeOption : ''}`}
          onClick={() => setMethod('stripe')}
        >
          <div className={styles.optionIconContainer}>
            <CreditCard size={20} color="#0ea5e9" />
          </div>
          <div className={styles.optionText}>
            <span className={styles.optionTitle}>Credit Card (Stripe)</span>
            <span className={styles.optionSubtitle}>Pay securely with Stripe</span>
          </div>
        </button>

        <button
          type="button"
          className={`${styles.optionBtn} ${method === 'paypal' ? styles.activeOption : ''}`}
          onClick={() => setMethod('paypal')}
        >
          <div className={styles.optionIconContainer}>
            <CreditCard size={20} color="#0ea5e9" />
          </div>
          <div className={styles.optionText}>
            <span className={styles.optionTitle}>PayPal</span>
            <span className={styles.optionSubtitle}>Pay with your PayPal account</span>
          </div>
        </button>
      </div>

      <button className={styles.submitBtn} onClick={() => onNext({ paymentMethod: method })}>
        Complete Booking
      </button>
    </div>
  );
}