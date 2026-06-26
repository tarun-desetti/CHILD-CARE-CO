import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';
import GridDistortion from '../components/react-bits/GridDistortion';
import CurvedLoop from '../components/react-bits/CurvedLoop';

function Register() {
  const { login } = useContext(AuthContext);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};

    if (!username.trim() || username.length < 3) {
      newErrors.username = 'Name must be at least 3 characters.';
    }

    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!email) {
      newErrors.email = 'Please enter your email.';
    } else if (!emailPattern.test(email)) {
      newErrors.email = 'Invalid email address.';
    }

    const passwordPattern = /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{6,}$/;
    if (!password) {
      newErrors.password = 'Please enter your password.';
    } else if (!passwordPattern.test(password)) {
      newErrors.password = 'Password must be at least 6 characters, including a number & special character.';
    }

    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password })
      });

      const data = await response.json();

      if (response.ok) {
        login(data.token, data.user);
        navigate('/');
      } else {
        setErrors({ submit: data.message || 'Registration failed. User may already exist.' });
      }
    } catch (err) {
      console.error('Registration error:', err);
      setErrors({ submit: 'Could not connect to backend server. Make sure the Node server is running on port 5000.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page auth-page--distortion">
      <div className="auth-distortion-bg">
        <GridDistortion
          imageSrc="/images/about-bg.jpg"
          grid={12}
          mouse={0.12}
          strength={0.18}
          relaxation={0.88}
        />
        <div className="auth-distortion-overlay" />
      </div>

      <div className="auth-curved-text">
        <CurvedLoop
          marqueeText="Join Us ✦ Create Account ✦ Child Care Co. ✦"
          speed={1.5}
          curveAmount={200}
          direction="left"
          interactive={false}
          className="curved-loop-white"
        />
      </div>

      <div className="auth-container auth-container--wide">
        <h1 className="auth-title">Child Care Co.</h1>
        <h3 className="auth-subtitle">Create An Account</h3>

        {errors.submit && (
          <div className="auth-alert">{errors.submit}</div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-input-wrapper">
            <label htmlFor="username"><b>Full Name</b></label>
            <input
              type="text"
              className="auth-input"
              placeholder="Your Full Name"
              value={username}
              onChange={e => {
                setUsername(e.target.value);
                if (errors.username) setErrors(prev => ({ ...prev, username: '' }));
              }}
            />
            {errors.username && <span className="auth-error">{errors.username}</span>}
          </div>

          <div className="auth-input-wrapper">
            <label htmlFor="email"><b>Email Address</b></label>
            <input
              type="email"
              className="auth-input"
              placeholder="name@example.com"
              value={email}
              onChange={e => {
                setEmail(e.target.value);
                if (errors.email) setErrors(prev => ({ ...prev, email: '' }));
              }}
            />
            {errors.email && <span className="auth-error">{errors.email}</span>}
          </div>

          <div className="auth-input-wrapper">
            <label htmlFor="password"><b>Password</b></label>
            <input
              type="password"
              className="auth-input"
              placeholder="••••••••"
              value={password}
              onChange={e => {
                setPassword(e.target.value);
                if (errors.password) setErrors(prev => ({ ...prev, password: '' }));
              }}
            />
            {errors.password && <span className="auth-error">{errors.password}</span>}
          </div>

          <div className="auth-input-wrapper">
            <label htmlFor="confirmPassword"><b>Confirm Password</b></label>
            <input
              type="password"
              className="auth-input"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={e => {
                setConfirmPassword(e.target.value);
                if (errors.confirmPassword) setErrors(prev => ({ ...prev, confirmPassword: '' }));
              }}
            />
            {errors.confirmPassword && <span className="auth-error">{errors.confirmPassword}</span>}
          </div>

          <button type="submit" className="auth-btn-primary" disabled={loading}>
            {loading ? 'Creating Account...' : 'Register'}
          </button>
        </form>

        <div className="auth-footer-link">
          Already have an account? <Link to="/login">Login here</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
