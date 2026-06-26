import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect, createContext } from 'react';
import ClickSpark from './components/react-bits/ClickSpark';
import { AppointmentProvider } from './context/AppointmentContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';

export const AuthContext = createContext();

function App() {
  const [authState, setAuthState] = useState({
    token: null,
    user: null,
    loading: true
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (token && storedUser) {
      setAuthState({
        token,
        user: JSON.parse(storedUser),
        loading: false
      });
    } else {
      setAuthState({
        token: null,
        user: null,
        loading: false
      });
    }
  }, []);

  const login = (token, user) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    setAuthState({
      token,
      user,
      loading: false
    });
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setAuthState({
      token: null,
      user: null,
      loading: false
    });
  };

  if (authState.loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#f4f7fc' }}>
        <h3>Loading Child Care Co...</h3>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ authState, login, logout }}>
      <ClickSpark
        global
        sparkColor="#111111"
        sparkSize={14}
        sparkRadius={22}
        sparkCount={10}
        duration={450}
        extraScale={1.2}
      >
        <AppointmentProvider>
          <Router>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route
                path="/login"
                element={
                  authState.token
                    ? <Navigate to={authState.user?.role === 'admin' ? '/admin' : '/'} replace />
                    : <Login />
                }
              />
              <Route
                path="/register"
                element={
                  authState.token
                    ? <Navigate to="/" replace />
                    : <Register />
                }
              />
              <Route
                path="/admin"
                element={
                  authState.token && authState.user?.role === 'admin'
                    ? <AdminDashboard />
                    : <Navigate to="/login" replace />
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Router>
        </AppointmentProvider>
      </ClickSpark>
    </AuthContext.Provider>
  );
}

export default App;
