import React from 'react';
import { 
  Building2, Stethoscope, PartyPopper, Users, Check, 
  X, Calendar, CheckCircle, Clock, XCircle, Search, Filter, ChevronDown 
} from 'lucide-react';
import styles from './Admin.module.css';
import { useAdminLogic } from '../../hooks/useAdminLogic';

const getServiceIcon = (service) => {
  switch(service) {
    case 'Hotel': return <Building2 size={16} />;
    case 'Event': return <PartyPopper size={16} />;
    case 'Appointment': return <Stethoscope size={16} />;
    default: return null;
  }
};

function Administration() {
  const { 
    filteredBookings, 
    statusFilter, setStatusFilter, 
    serviceFilter, setServiceFilter, 
    statusOpen, setStatusOpen, 
    serviceOpen, setServiceOpen, 
    searchQuery, Stats, 
    Actions, normalize 
  } = useAdminLogic();

  return (
    <div className={styles.adminContainer}>
      <h1>Admin Panel</h1>
      <p>Manage all bookings and view statistics</p>

      <section className={styles.statsRow}>
        <div className={styles.card}>
          <Calendar size={20} /> Total Bookings <span>{Stats.total}</span>
        </div>
        <div className={styles.card}>
          <CheckCircle size={20} /> Confirmed <span>{Stats.confirmed}</span>
        </div>
        <div className={styles.card}>
          <Clock size={20} /> Pending <span>{Stats.pending}</span>
        </div>
        <div className={styles.card}>
          <XCircle size={20} /> Cancelled <span>{Stats.cancelled}</span>
        </div>
      </section>

      <section className={styles.filterRow}>
        <div className={styles.searchBox}>
          <Search size={18} color="#94a3b8" />
          <input type="text" placeholder="Search by name, email, or booking ID..." 
                 value={searchQuery.search} onChange={(e) => searchQuery.set(e.target.value)} />
        </div>
        
        {/* Status Dropdown */}
        <div className={styles.dropdownContainer}>
          <button className={styles.filterBtn} onClick={() => setStatusOpen(!statusOpen)}>
            <Filter size={16} /> {statusFilter} <ChevronDown size={16} />
          </button>
          {statusOpen && (
            <div className={styles.dropdownMenu}>
              {['All Status', 'Confirmed', 'Pending', 'Cancelled'].map(s => (
                <div key={s} onClick={() => { setStatusFilter(s); setStatusOpen(false); }}>{s}</div>
              ))}
            </div>
          )}
        </div>

        {/* Service Dropdown */}
        <div className={styles.dropdownContainer}>
          <button className={styles.filterBtn} onClick={() => setServiceOpen(!serviceOpen)}>
            <Filter size={16} /> {serviceFilter} <ChevronDown size={16} />
          </button>
          {serviceOpen && (
            <div className={styles.dropdownMenu}>
              {['All Services', 'Hotel', 'Event', 'Appointment'].map(s => (
                <div key={s} onClick={() => { setServiceFilter(s); setServiceOpen(false); }}>{s}</div>
              ))}
            </div>
          )}
        </div>
      </section>

      <table className={styles.bookingsTable}>
        <thead>
          <tr>
            <th>BOOKING</th>
            <th>CUSTOMER</th>
            <th>DATE & TIME</th>
            <th>SERVICE</th>
            <th>STATUS</th>
            <th>PAYMENT</th>
            <th>ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {filteredBookings.map((b) => (
            <tr key={b.id}>
              <td>
                <div className={styles.bookingId}>
                  {getServiceIcon(b.serviceType || b.service)} #{b.id}
                </div>
                <div className={styles.guests}><Users size={12}/> {b.guests}</div>
              </td>
              <td>
                <strong>{b.fullName || b.customer}</strong><br/>
                <small style={{color: '#64748b'}}>{b.email}</small>
              </td>
              <td>{b.date}<br/>{b.time}</td>
              <td>{b.serviceType || b.service}</td>
              <td>
                <span className={`${styles.badge} ${styles[normalize(b.status)]}`}>
                  {b.status}
                </span>
              </td>
              <td className={styles[normalize(b.payment)]}>$ {b.payment}</td>
              <td>
                <div className={styles.actions}>
                  {b.status !== 'Cancelled' && (
                    <>
                      <Check className={styles.iconBtn} onClick={() => Actions.approve(b.id)} />
                      <X className={styles.iconBtn} onClick={() => Actions.cancel(b.id)} />
                    </>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Administration;