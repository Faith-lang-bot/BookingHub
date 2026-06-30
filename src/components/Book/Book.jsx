import React, { useState } from 'react';
import BookingDetails from '../Step/BookingDetails';
import Confirmation from '../Step/Confirmation';
import PaymentMethod from '../Step/PaymentMethod';
import ServiceSelection from '../Step/ServiceSelection';
import { ArrowLeft, Check } from 'lucide-react'; 
import styles from './Book.module.css';       

function Book() {
  const [currentStep, setCurrentStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    serviceType: 'Hotel Booking' // Set a fallback default state
  });

  const nextStep = (data) => {
    // Collects everything passed from step handlers, including selected service selections
    setBookingData((prev) => ({ ...prev, ...data }));
    setCurrentStep((prev) => prev + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  return (
    <div className={styles.container}>
      {/* Back button matching screenshot navigation layout */}
      <div className={styles.navHeader}>
        <button 
          onClick={prevStep} 
          className={styles.backButton}
          disabled={currentStep === 1 || currentStep === 4}
          style={{ visibility: (currentStep > 1 && currentStep < 4) ? 'visible' : 'hidden' }}
        >
          <ArrowLeft size={16} /> Back
        </button>
      </div>

      {/* Title block matching image_4a7f5e.png */}
      <div className={styles.headerTitleBlock}>
        <h1 className={styles.title}>New Booking</h1>
        <p className={styles.subtitle}>Create a new booking in just a few steps</p>
      </div>

      {/* Connected Stepper Progress Component Layer */}
      <div className={styles.stepperContainer}>
        {[1, 2, 3, 4].map((step, index) => {
          const isCompleted = currentStep > step;
          const isActive = currentStep === step;

          return (
            <React.Fragment key={step}>
              <div className={`${styles.step} ${isActive ? styles.active : ''} ${isCompleted ? styles.completed : ''}`}>
                <div className={styles.circle}>
                  {/* Displays custom check icon layout when completed */}
                  {isCompleted ? (
                    <div className={styles.checkInner}>
                      <Check size={14} strokeWidth={3} />
                    </div>
                  ) : (
                    <span>{step}</span>
                  )}
                </div>
                <span className={styles.stepLabel}>
                  {['Service', 'Details', 'Payment', 'Confirmation'][step - 1]}
                </span>
              </div>
              {/* Connected background link rules */}
              {index < 3 && (
                <div className={`${styles.line} ${currentStep > step ? styles.lineCompleted : ''}`} />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Step Router Content Viewports */}
      <div className={styles.cardWrapper}>
        {currentStep === 1 && (
          <ServiceSelection onNext={nextStep} />
        )}
        
        {currentStep === 2 && (
          <BookingDetails 
            onNext={nextStep} 
            onBack={prevStep} 
            serviceType={bookingData.serviceType} // <-- Dynamic prop sent down here
          />
        )}
        
        {currentStep === 3 && (
          <PaymentMethod onNext={nextStep} bookingData={bookingData} />
        )}
        
        {currentStep === 4 && (
          <Confirmation bookingData={bookingData} />
        )}
      </div>
    </div>
  );
}

export default Book;