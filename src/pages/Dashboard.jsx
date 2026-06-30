import React from 'react'
import Header from '../components/Header/Header'
import Icons from '../components/Icons/Icons'
import Event from '../components/Event/Event'
import New from '../components/New/New'
import styles from './Dashboard.module.css';

function Dashboard() {
  return (
    <div className={styles.pageBackground}>
      <div className={styles.dashboardContainer}>
        <Header />
        <Icons />
        <Event />
        <New />
      </div>

    </div>
  )
}

export default Dashboard