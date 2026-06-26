import { useState, useEffect, useCallback } from 'react';
import Stepper, { Step } from './react-bits/Stepper';
import './AppointmentModal.css';

const departments = [
  'Behavioural Therapy',
  'Art Therapy',
  'Play Therapy',
  'Speech Therapy',
  'Family Therapy'
];

function AppointmentModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    department: '',
    phone: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setCompleted(false);
      setErrors({});
    }
  }, [isOpen]);

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateStep = step => {
    const newErrors = {};
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    const phonePattern = /^[0-9]{10}$/;

    if (step === 1) {
      if (!formData.name.trim()) newErrors.name = 'Please enter your name.';
      if (!formData.email.trim()) {
        newErrors.email = 'Please enter your email.';
      } else if (!emailPattern.test(formData.email)) {
        newErrors.email = 'Please enter a valid email address.';
      }
    }

    if (step === 2) {
      if (!formData.phone.trim()) {
        newErrors.phone = 'Please enter your phone number.';
      } else if (!phonePattern.test(formData.phone)) {
        newErrors.phone = 'Please enter a valid 10-digit phone number.';
      }
      if (!formData.date) newErrors.date = 'Please select a date.';
    }

    if (step === 3) {
      if (!formData.department) newErrors.department = 'Please select a service.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBeforeNext = useCallback(async step => validateStep(step), [formData]);

  const handleFinalStepCompleted = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setCompleted(true);
        setFormData({ name: '', email: '', date: '', department: '', phone: '', message: '' });
      } else {
        alert(data.message || 'Failed to book appointment. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Could not connect to server. Please ensure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="appointment-modal-overlay" onClick={onClose}>
      <div className="appointment-modal" onClick={e => e.stopPropagation()}>
        <button type="button" className="appointment-modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>

        {completed ? (
          <div className="step-success">
            <div className="step-success-icon">✓</div>
            <h3 style={{ color: '#30C1C1', marginBottom: '0.5rem' }}>Appointment Booked!</h3>
            <p style={{ color: '#666', marginBottom: '1.5rem' }}>
              Thank you! We'll confirm your appointment shortly.
            </p>
            <button type="button" className="next-button" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="appointment-modal-header">
              <h2>Book Your Appointment</h2>
              <p>Complete each step to schedule your visit</p>
            </div>

            <Stepper
              initialStep={1}
              backButtonText="Previous"
              nextButtonText="Next"
              completeButtonText={loading ? 'Booking...' : 'Confirm Booking'}
              onBeforeNext={handleBeforeNext}
              onFinalStepCompleted={handleFinalStepCompleted}
              nextButtonProps={{ disabled: loading }}
            >
              <Step>
                <h3>Your Details</h3>
                <p>Let's start with your basic information</p>
                <div className="step-field">
                  <label htmlFor="modal-name">Full Name</label>
                  <input
                    type="text"
                    id="modal-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                  />
                  {errors.name && <span className="step-field-error">{errors.name}</span>}
                </div>
                <div className="step-field">
                  <label htmlFor="modal-email">Email Address</label>
                  <input
                    type="email"
                    id="modal-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                  />
                  {errors.email && <span className="step-field-error">{errors.email}</span>}
                </div>
              </Step>

              <Step>
                <h3>Contact & Schedule</h3>
                <p>When would you like to visit us?</p>
                <div className="step-field">
                  <label htmlFor="modal-phone">Phone Number</label>
                  <input
                    type="tel"
                    id="modal-phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="10-digit phone number"
                  />
                  {errors.phone && <span className="step-field-error">{errors.phone}</span>}
                </div>
                <div className="step-field">
                  <label htmlFor="modal-date">Preferred Date</label>
                  <input
                    type="date"
                    id="modal-date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                  />
                  {errors.date && <span className="step-field-error">{errors.date}</span>}
                </div>
              </Step>

              <Step>
                <h3>Select Service</h3>
                <p>Choose the therapy that best fits your needs</p>
                <div className="step-field">
                  <label htmlFor="modal-department">Treatment Type</label>
                  <select
                    id="modal-department"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                  >
                    <option value="">Select a service</option>
                    {departments.map((dept, index) => (
                      <option key={index} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                  {errors.department && <span className="step-field-error">{errors.department}</span>}
                </div>
                <div className="step-field">
                  <label htmlFor="modal-message">Additional Notes (Optional)</label>
                  <textarea
                    id="modal-message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us anything else we should know..."
                    style={{ resize: 'none' }}
                  />
                </div>
              </Step>

              <Step>
                <h3>Review & Confirm</h3>
                <p>Please verify your appointment details</p>
                <div className="step-review-item">
                  <strong>Name</strong>
                  <span>{formData.name}</span>
                </div>
                <div className="step-review-item">
                  <strong>Email</strong>
                  <span>{formData.email}</span>
                </div>
                <div className="step-review-item">
                  <strong>Phone</strong>
                  <span>{formData.phone}</span>
                </div>
                <div className="step-review-item">
                  <strong>Date</strong>
                  <span>{formData.date}</span>
                </div>
                <div className="step-review-item">
                  <strong>Service</strong>
                  <span>{formData.department}</span>
                </div>
                {formData.message && (
                  <div className="step-review-item">
                    <strong>Notes</strong>
                    <span>{formData.message}</span>
                  </div>
                )}
              </Step>
            </Stepper>
          </>
        )}
      </div>
    </div>
  );
}

export default AppointmentModal;
