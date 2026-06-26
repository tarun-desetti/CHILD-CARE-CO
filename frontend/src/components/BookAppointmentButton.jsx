import './BookAppointmentButton.css';

function BookAppointmentButton({ onClick, size = 'default', className = '' }) {
  return (
    <button
      type="button"
      className={`book-appointment-btn book-appointment-btn--${size} ${className}`}
      onClick={onClick}
      aria-label="Book an appointment"
    >
      <span className="book-appointment-btn__glow" aria-hidden="true" />
      <span className="book-appointment-btn__ring" aria-hidden="true" />
      <span className="book-appointment-btn__content">
        <svg className="book-appointment-btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
          <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
        </svg>
        <span className="book-appointment-btn__text">Book an Appointment</span>
        <span className="book-appointment-btn__arrow">→</span>
      </span>
    </button>
  );
}

export default BookAppointmentButton;
