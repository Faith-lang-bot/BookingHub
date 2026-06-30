import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../../components/Sidebar/Sidebar'; // Adjust this based on your exact Sidebar location
import styles from './MainLayout.module.css';

function MainLayout() {
  return (
    <div className={styles.layoutWrapper}>
      <Sidebar />
      <main className={styles.contentArea}>
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;