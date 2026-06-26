import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';
import GridDistortion from '../components/react-bits/GridDistortion';
import CurvedLoop from '../components/react-bits/CurvedLoop';

function Login() {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};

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
      newErrors.password = 'Password must contain at least 6 characters, including a number & special character.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
        login(data.token, data.user);
        if (data.user.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/');
        }
      } else {
        setErrors({ submit: data.message || 'Invalid login credentials.' });
      }
    } catch (err) {
      console.error('Login error:', err);
      setErrors({ submit: 'Could not connect to backend server. Make sure the Node server is running on port 5000.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page auth-page--distortion">
      <div className="auth-distortion-bg">
        <GridDistortion
          imageSrc="/images/slider3.jpg"
          grid={12}
          mouse={0.12}
          strength={0.18}
          relaxation={0.88}
        />
        <div className="auth-distortion-overlay" />
      </div>

      <div className="auth-curved-text">
        <CurvedLoop
          marqueeText="Welcome Back ✦ Child Care Co. ✦"
          speed={1.5}
          curveAmount={200}
          direction="right"
          interactive={false}
          className="curved-loop-white"
        />
      </div>

      <div className="auth-container">
        <h1 className="auth-title">Child Care Co.</h1>
        <h3 className="auth-subtitle">Welcome Back</h3>

        {errors.submit && (
          <div className="auth-alert">{errors.submit}</div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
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

          <button type="submit" className="auth-btn-primary" disabled={loading}>
            {loading ? 'Logging in...' : 'Sign In'}
          </button>
        </form>

        <div className="auth-footer-link">
          Don't have an account? <Link to="/register">Register here</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
