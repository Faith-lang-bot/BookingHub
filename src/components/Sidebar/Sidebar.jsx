import React, { useState } from 'react';
import { NavLink } from 'react-router-dom'; // 1. Import NavLink
import { 
  LayoutGrid, 
  Plus, 
  Calendar, 
  ShieldCheck, 
  LogOut, 
  CalendarDays, 
  Menu, 
  X 
} from 'lucide-react';
import styles from './Sidebar.module.css';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid, path: '/dashboard' },
  { id: 'booking', label: 'New Booking', icon: Plus, path: '/booking' },
  { id: 'calendar', label: 'Calendar', icon: Calendar, path: '/calendar' },
  { id: 'admin', label: 'Admin Panel', icon: ShieldCheck, path: '/admin' },
];

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <>
      <button className={styles.mobileToggle} onClick={toggleSidebar}>
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <div 
        className={`${styles.overlay} ${isOpen ? styles.overlayVisible : ''}`} 
        onClick={() => setIsOpen(false)} 
      />

      <aside className={`${styles.sidebar} ${isOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.topSection}>
          <div className={styles.logo}>
            <CalendarDays size={26} strokeWidth={2.5} />
            <span>BookingHub</span>
          </div>

          <nav className={styles.nav}>
            {navItems.map((item) => (
              <NavLink 
                key={item.id} 
                to={item.path} // 2. Use 'to' for navigation
                className={({ isActive }) => 
                  `${styles.navItem} ${isActive ? styles.active : ''}`
                } // 3. NavLink provides isActive automatically
                onClick={() => setIsOpen(false)}
              >
                {({ isActive }) => (
                  <>
                    <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className={styles.bottomSection}>
          <div className={styles.profileCard}>
            <div className={styles.avatar}>JD</div>
            <div className={styles.userDetails}>
              <span className={styles.userName}>John Doe</span>
              <span className={styles.userRole}>Admin</span>
            </div>
          </div>
          
          {/* Typically Logout is a NavLink to /login or a button */}
          <NavLink to="/login" className={styles.logoutBtn}>
            <LogOut size={20} />
            <span>Logout</span>
          </NavLink>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;