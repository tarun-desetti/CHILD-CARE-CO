import { useState } from 'react';

function AppointmentForm() {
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
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const departments = [
    'Behavioural Therapy',
    'Art Therapy',
    'Play Therapy',
    'Speech Therapy',
    'Family Therapy'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    // Clear validation error when typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name.';
    }

    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email.';
    } else if (!emailPattern.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.date) {
      newErrors.date = 'Please select a date.';
    }

    if (!formData.department) {
      newErrors.department = 'Please select a department/service.';
    }

    const phonePattern = /^[0-9]{10}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = 'Please enter your phone number.';
    } else if (!phonePattern.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit phone number.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setSubmitSuccess(false);

    try {
      const response = await fetch('http://localhost:5000/api/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitSuccess(true);
        alert('Appointment booked successfully!');
        // Reset form
        setFormData({
          name: '',
          email: '',
          date: '',
          department: '',
          phone: '',
          message: ''
        });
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

  return (
    <section id="appointment" data-stellar-background-ratio="3">
      <div className="container">
        <div className="row">
          <div className="col-md-6 col-sm-6">
            <img src="/images/appointment-image.jpg" className="img-responsive" alt="Speech and Behavioral Therapy" />
          </div>

          <div className="col-md-6 col-sm-6">
            <form id="appointment-form" role="form" onSubmit={handleSubmit}>
              <div className="section-title wow fadeInUp" data-wow-delay="0.4s">
                <h2>Make an appointment</h2>
              </div>

              <div className="wow fadeInUp" data-wow-delay="0.8s">
                <div className="col-md-6 col-sm-6" style={{ marginBottom: '15px' }}>
                  <label htmlFor="name">Name</label>
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Full Name"
                  />
                  {errors.name && <span style={{ color: '#e06c75', fontSize: '12px' }}>{errors.name}</span>}
                </div>

                <div className="col-md-6 col-sm-6" style={{ marginBottom: '15px' }}>
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your Email"
                  />
                  {errors.email && <span style={{ color: '#e06c75', fontSize: '12px' }}>{errors.email}</span>}
                </div>

                <div className="col-md-6 col-sm-6" style={{ marginBottom: '15px' }}>
                  <label htmlFor="date">Select Date</label>
                  <input
                    type="date"
                    name="date"
                    id="date"
                    className="form-control"
                    value={formData.date}
                    onChange={handleChange}
                  />
                  {errors.date && <span style={{ color: '#e06c75', fontSize: '12px' }}>{errors.date}</span>}
                </div>

                <div className="col-md-6 col-sm-6" style={{ marginBottom: '15px' }}>
                  <label htmlFor="select">Select Department</label>
                  <select
                    className="form-control"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                  >
                    <option value="">Select a service</option>
                    {departments.map((dept, index) => (
                      <option key={index} value={dept}>{dept}</option>
                    ))}
                  </select>
                  {errors.department && <span style={{ color: '#e06c75', fontSize: '12px' }}>{errors.department}</span>}
                </div>

                <div className="col-md-12 col-sm-12" style={{ marginBottom: '15px' }}>
                  <label htmlFor="telephone">Phone Number</label>
                  <input
                    type="tel"
                    className="form-control"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Phone (10 digits)"
                  />
                  {errors.phone && <span style={{ color: '#e06c75', fontSize: '12px' }}>{errors.phone}</span>}

                  <label htmlFor="Message" style={{ marginTop: '10px' }}>Additional Message</label>
                  <textarea
                    className="form-control"
                    rows="5"
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Message"
                    style={{ resize: 'none' }}
                  ></textarea>

                  <button
                    type="submit"
                    className="form-control"
                    id="cf-submit"
                    name="submit"
                    disabled={loading}
                    style={{ backgroundColor: '#4CAFAA', color: '#fff', fontWeight: 'bold', marginTop: '15px' }}
                  >
                    {loading ? 'Booking...' : 'Book My Appointment'}
                  </button>

                  {submitSuccess && (
                    <div style={{ color: '#2db3b3', marginTop: '10px', fontWeight: '500', textAlign: 'center' }}>
                      Success! Your appointment is recorded.
                    </div>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AppointmentForm;
