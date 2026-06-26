import { createContext, useContext, useState, useCallback } from 'react';
import AppointmentModal from '../components/AppointmentModal';

const AppointmentContext = createContext(null);

export function AppointmentProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);

  const openAppointment = useCallback(() => setIsOpen(true), []);
  const closeAppointment = useCallback(() => setIsOpen(false), []);

  return (
    <AppointmentContext.Provider value={{ openAppointment, closeAppointment }}>
      {children}
      <AppointmentModal isOpen={isOpen} onClose={closeAppointment} />
    </AppointmentContext.Provider>
  );
}

export function useAppointment() {
  const ctx = useContext(AppointmentContext);
  if (!ctx) {
    throw new Error('useAppointment must be used within AppointmentProvider');
  }
  return ctx;
}

export default AppointmentContext;
