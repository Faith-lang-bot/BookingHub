import { useState, useEffect } from 'react';
import { collection, onSnapshot, updateDoc, doc } from "firebase/firestore";
import { db } from "../firebase/firebase";

export const useAdminLogic = () => {
  const [bookings, setBookings] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [serviceFilter, setServiceFilter] = useState('All Services');
  const [statusOpen, setStatusOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Real-time Firestore Listener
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

  // Normalizer for case-insensitive matching
  const normalize = (text) => (text || "").toLowerCase().trim();

  // Filter & Search Logic
  const filteredBookings = bookings.filter(b => {
    const matchStatus = statusFilter === 'All Status' || normalize(b.status) === normalize(statusFilter);
    const matchService = serviceFilter === 'All Services' || b.serviceType === serviceFilter || b.service === serviceFilter;
    
    const searchString = searchQuery.toLowerCase();
    const matchSearch = 
      searchQuery === '' ||
      (b.fullName && b.fullName.toLowerCase().includes(searchString)) ||
      (b.customer && b.customer.toLowerCase().includes(searchString)) ||
      (b.email && b.email.toLowerCase().includes(searchString)) ||
      (b.id && b.id.toLowerCase().includes(searchString));

    return matchStatus && matchService && matchSearch;
  });

  // Action Handlers
  const approveBooking = async (id) => {
    await updateDoc(doc(db, "bookings", id), {
      status: "Confirmed"
    });
  };

  const cancelBooking = async (id) => {
    await updateDoc(doc(db, "bookings", id), {
      status: "Cancelled"
    });
  };

  // Compute Stats
  const totalCount = bookings.length;
  const confirmedCount = bookings.filter(b => normalize(b.status) === 'confirmed').length;
  const pendingCount = bookings.filter(b => normalize(b.status) === 'pending').length;
  const cancelledCount = bookings.filter(b => normalize(b.status) === 'cancelled').length;

  return {
    filteredBookings,
    statusFilter,
    setStatusFilter,
    serviceFilter,
    setServiceFilter,
    statusOpen,
    setStatusOpen,
    serviceOpen,
    setServiceOpen,
    searchQuery: { search: searchQuery, set: setSearchQuery },
    Stats: { total: totalCount, confirmed: confirmedCount, pending: pendingCount, cancelled: cancelledCount },
    Actions: { approve: approveBooking, cancel: cancelBooking },
    normalize
  };
};