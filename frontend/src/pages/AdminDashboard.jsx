import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';
import { 
  Users, 
  Calendar, 
  Activity, 
  Clock, 
  Search, 
  CheckCircle, 
  XCircle, 
  Trash2, 
  LogOut, 
  Home as HomeIcon, 
  FileText,
  Save,
  ChevronRight
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

const COLORS = ['#30C1C1', '#4CAFAA', '#FFAE5D', '#E06C75', '#A6C8FF'];

function AdminDashboard() {
  const { authState, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('summary'); // summary, appointments, patients
  const [stats, setStats] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [medicalNotes, setMedicalNotes] = useState('');
  const [loading, setLoading] = useState(true);

  // Fetch all dashboard data
  const fetchDashboardData = async () => {
    setLoading(true);
    const token = authState.token;
    const headers = {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };

    try {
      // 1. Fetch stats
      const statsRes = await fetch('http://localhost:5000/api/patients/stats/summary', { headers });
      const statsData = await statsRes.json();
      setStats(statsData);

      // 2. Fetch appointments
      const appRes = await fetch('http://localhost:5000/api/appointments', { headers });
      const appData = await appRes.json();
      setAppointments(appData);

      // 3. Fetch patients
      const patRes = await fetch('http://localhost:5000/api/patients', { headers });
      const patData = await patRes.json();
      setPatients(patData);
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authState.token) {
      fetchDashboardData();
    }
  }, [authState.token]);

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      const response = await fetch(`http://localhost:5000/api/appointments/${id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${authState.token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (response.ok) {
        // Refresh local data
        fetchDashboardData();
      } else {
        alert('Failed to update appointment status.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteAppointment = async (id) => {
    if (!window.confirm('Are you sure you want to delete this appointment?')) return;

    try {
      const response = await fetch(`http://localhost:5000/api/appointments/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${authState.token}`
        }
      });

      if (response.ok) {
        fetchDashboardData();
      } else {
        alert('Failed to delete appointment.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateNotes = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/patients/${id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${authState.token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ medicalNotes })
      });

      if (response.ok) {
        alert('Patient medical notes updated successfully!');
        setSelectedPatient(null);
        fetchDashboardData();
      } else {
        alert('Failed to update patient records.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const filteredAppointments = appointments.filter(app => 
    app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredPatients = patients.filter(pat => 
    pat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pat.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', height: '100vh', background: '#0f172a', color: '#e2e8f0', overflow: 'hidden', fontFamily: 'Poppins' }}>
      
      {/* SIDEBAR */}
      <aside style={{ width: '260px', background: '#1e293b', display: 'flex', flexDirection: 'column', borderRight: '1px solid #334155' }}>
        <div style={{ padding: '24px', display: 'flex', alignItems: 'center', borderBottom: '1px solid #334155' }}>
          <img src="/images/logo.jpg" alt="Logo" style={{ width: '40px', height: '40px', borderRadius: '50%', marginRight: '12px' }} />
          <h2 style={{ fontSize: '18px', fontWeight: 'bold', color: '#30C1C1', margin: 0 }}>Child Care Co.</h2>
        </div>

        <nav style={{ flex: 1, padding: '20px 12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <button 
            onClick={() => { setActiveTab('summary'); setSearchTerm(''); }}
            style={{
              display: 'flex', alignItems: 'center', gap: '12px', width: '100%', padding: '12px',
              borderRadius: '8px', border: 'none', background: activeTab === 'summary' ? '#30C1C1' : 'transparent',
              color: activeTab === 'summary' ? '#1e293b' : '#94a3b8', fontWeight: '600', textAlign: 'left', cursor: 'pointer', transition: 'all 0.3s'
            }}
          >
            <Activity size={20} /> Dashboard Summary
          </button>

          <button 
            onClick={() => { setActiveTab('appointments'); setSearchTerm(''); }}
            style={{
              display: 'flex', alignItems: 'center', gap: '12px', width: '100%', padding: '12px',
              borderRadius: '8px', border: 'none', background: activeTab === 'appointments' ? '#30C1C1' : 'transparent',
              color: activeTab === 'appointments' ? '#1e293b' : '#94a3b8', fontWeight: '600', textAlign: 'left', cursor: 'pointer', transition: 'all 0.3s'
            }}
          >
            <Calendar size={20} /> Appointments
          </button>

          <button 
            onClick={() => { setActiveTab('patients'); setSearchTerm(''); }}
            style={{
              display: 'flex', alignItems: 'center', gap: '12px', width: '100%', padding: '12px',
              borderRadius: '8px', border: 'none', background: activeTab === 'patients' ? '#30C1C1' : 'transparent',
              color: activeTab === 'patients' ? '#1e293b' : '#94a3b8', fontWeight: '600', textAlign: 'left', cursor: 'pointer', transition: 'all 0.3s'
            }}
          >
            <Users size={20} /> Patient Records
          </button>
        </nav>

        <div style={{ padding: '20px', borderTop: '1px solid #334155', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button 
            onClick={() => navigate('/')} 
            style={{
              display: 'flex', alignItems: 'center', gap: '10px', width: '100%', padding: '10px',
              background: '#334155', border: 'none', borderRadius: '6px', color: '#e2e8f0', cursor: 'pointer', fontSize: '14px', fontWeight: '500'
            }}
          >
            <HomeIcon size={18} /> Go to Website
          </button>
          
          <button 
            onClick={handleLogout} 
            style={{
              display: 'flex', alignItems: 'center', gap: '10px', width: '100%', padding: '10px',
              background: 'rgba(224, 108, 117, 0.1)', border: '1px solid rgba(224, 108, 117, 0.2)', borderRadius: '6px', color: '#e06c75', cursor: 'pointer', fontSize: '14px', fontWeight: '500'
            }}
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTAINER */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        
        {/* TOP HEADER */}
        <header style={{ height: '70px', background: '#1e293b', borderBottom: '1px solid #334155', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 30px' }}>
          <div>
            <h1 style={{ fontSize: '20px', fontWeight: '600', color: '#ffffff', margin: 0 }}>
              {activeTab === 'summary' && 'Management Dashboard'}
              {activeTab === 'appointments' && 'Appointment Schedules'}
              {activeTab === 'patients' && 'Clinical Patient Directory'}
            </h1>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <span style={{ fontSize: '14px', color: '#94a3b8' }}>Logged in as: <strong style={{ color: '#30C1C1' }}>Admin</strong></span>
          </div>
        </header>

        {/* CONTENT WINDOW */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '30px' }}>
          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
              <h3>Loading Dashboard Data...</h3>
            </div>
          ) : (
            <>
              {/* TAB 1: SUMMARY DASHBOARD */}
              {activeTab === 'summary' && stats && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                  
                  {/* METRIC CARDS */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
                    <div style={{ background: '#1e293b', padding: '24px', borderRadius: '12px', border: '1px solid #334155', display: 'flex', alignItems: 'center', gap: '20px' }}>
                      <div style={{ background: 'rgba(48, 193, 193, 0.1)', color: '#30C1C1', padding: '16px', borderRadius: '8px' }}>
                        <Calendar size={24} />
                      </div>
                      <div>
                        <span style={{ fontSize: '14px', color: '#94a3b8' }}>Total Appointments</span>
                        <h2 style={{ fontSize: '28px', fontWeight: '700', margin: '5px 0 0', color: '#ffffff' }}>{stats.totals.appointments}</h2>
                      </div>
                    </div>

                    <div style={{ background: '#1e293b', padding: '24px', borderRadius: '12px', border: '1px solid #334155', display: 'flex', alignItems: 'center', gap: '20px' }}>
                      <div style={{ background: 'rgba(76, 175, 170, 0.1)', color: '#4CAFAA', padding: '16px', borderRadius: '8px' }}>
                        <Users size={24} />
                      </div>
                      <div>
                        <span style={{ fontSize: '14px', color: '#94a3b8' }}>Active Patients</span>
                        <h2 style={{ fontSize: '28px', fontWeight: '700', margin: '5px 0 0', color: '#ffffff' }}>{stats.totals.patients}</h2>
                      </div>
                    </div>

                    <div style={{ background: '#1e293b', padding: '24px', borderRadius: '12px', border: '1px solid #334155', display: 'flex', alignItems: 'center', gap: '20px' }}>
                      <div style={{ background: 'rgba(255, 174, 93, 0.1)', color: '#FFAE5D', padding: '16px', borderRadius: '8px' }}>
                        <Clock size={24} />
                      </div>
                      <div>
                        <span style={{ fontSize: '14px', color: '#94a3b8' }}>Pending Approvals</span>
                        <h2 style={{ fontSize: '28px', fontWeight: '700', margin: '5px 0 0', color: '#ffffff' }}>{stats.status.Pending}</h2>
                      </div>
                    </div>

                    <div style={{ background: '#1e293b', padding: '24px', borderRadius: '12px', border: '1px solid #334155', display: 'flex', alignItems: 'center', gap: '20px' }}>
                      <div style={{ background: 'rgba(166, 200, 255, 0.1)', color: '#A6C8FF', padding: '16px', borderRadius: '8px' }}>
                        <CheckCircle size={24} />
                      </div>
                      <div>
                        <span style={{ fontSize: '14px', color: '#94a3b8' }}>Completed Sessions</span>
                        <h2 style={{ fontSize: '28px', fontWeight: '700', margin: '5px 0 0', color: '#ffffff' }}>{stats.status.Completed}</h2>
                      </div>
                    </div>
                  </div>

                  {/* CHARTS CONTAINER */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '30px' }}>
                    
                    {/* Area Chart: Monthly Trend */}
                    <div style={{ background: '#1e293b', padding: '24px', borderRadius: '12px', border: '1px solid #334155' }}>
                      <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '20px', color: '#ffffff' }}>Appointment Bookings Trend</h3>
                      <div style={{ height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={stats.monthlyTrends}>
                            <defs>
                              <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#30C1C1" stopOpacity={0.4}/>
                                <stop offset="95%" stopColor="#30C1C1" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                            <XAxis dataKey="month" stroke="#94a3b8" />
                            <YAxis stroke="#94a3b8" />
                            <Tooltip contentStyle={{ background: '#1e293b', borderColor: '#334155', color: '#ffffff' }} />
                            <Area type="monotone" dataKey="appointments" stroke="#30C1C1" fillOpacity={1} fill="url(#colorCount)" />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Pie Chart: Department Distribution */}
                    <div style={{ background: '#1e293b', padding: '24px', borderRadius: '12px', border: '1px solid #334155' }}>
                      <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '20px', color: '#ffffff' }}>Therapy Department Share</h3>
                      <div style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {stats.departments.length === 0 ? (
                          <p style={{ color: '#94a3b8' }}>No department data available yet.</p>
                        ) : (
                          <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                              <Pie
                                data={stats.departments}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                outerRadius={80}
                                fill="#8884d8"
                                dataKey="value"
                              >
                                {stats.departments.map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                              </Pie>
                              <Tooltip contentStyle={{ background: '#1e293b', borderColor: '#334155', color: '#ffffff' }} />
                              <Legend />
                            </PieChart>
                          </ResponsiveContainer>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: APPOINTMENTS TABLE */}
              {activeTab === 'appointments' && (
                <div style={{ background: '#1e293b', borderRadius: '12px', border: '1px solid #334155', padding: '24px' }}>
                  
                  {/* Search Bar */}
                  <div style={{ display: 'flex', alignItems: 'center', background: '#0f172a', padding: '8px 16px', borderRadius: '8px', border: '1px solid #334155', marginBottom: '20px', maxWidth: '400px' }}>
                    <Search size={18} style={{ color: '#94a3b8', marginRight: '10px' }} />
                    <input 
                      type="text" 
                      placeholder="Search appointments by name, email, therapy..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      style={{ background: 'transparent', border: 'none', color: '#e2e8f0', width: '100%', outline: 'none', fontSize: '14px' }}
                    />
                  </div>

                  {/* Table */}
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid #334155', color: '#94a3b8' }}>
                          <th style={{ padding: '12px' }}>Patient Name</th>
                          <th style={{ padding: '12px' }}>Email</th>
                          <th style={{ padding: '12px' }}>Booking Date</th>
                          <th style={{ padding: '12px' }}>Therapy Dept</th>
                          <th style={{ padding: '12px' }}>Phone</th>
                          <th style={{ padding: '12px' }}>Status</th>
                          <th style={{ padding: '12px', textAlign: 'center' }}>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredAppointments.length === 0 ? (
                          <tr>
                            <td colSpan="7" style={{ padding: '20px', textAlign: 'center', color: '#94a3b8' }}>No appointments found.</td>
                          </tr>
                        ) : (
                          filteredAppointments.map((app) => (
                            <tr key={app._id} style={{ borderBottom: '1px solid #334155', transition: 'background 0.2s' }}>
                              <td style={{ padding: '16px 12px', fontWeight: '600', color: '#ffffff' }}>{app.name}</td>
                              <td style={{ padding: '16px 12px', color: '#94a3b8' }}>{app.email}</td>
                              <td style={{ padding: '16px 12px' }}>{new Date(app.date).toLocaleDateString()}</td>
                              <td style={{ padding: '16px 12px', color: '#30C1C1' }}>{app.department}</td>
                              <td style={{ padding: '16px 12px' }}>{app.phone}</td>
                              <td style={{ padding: '16px 12px' }}>
                                <span style={{
                                  padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: '600',
                                  background: app.status === 'Approved' ? 'rgba(76, 175, 170, 0.15)' : 
                                              app.status === 'Completed' ? 'rgba(166, 200, 255, 0.15)' :
                                              app.status === 'Cancelled' ? 'rgba(224, 108, 117, 0.15)' : 'rgba(255, 174, 93, 0.15)',
                                  color: app.status === 'Approved' ? '#4CAFAA' : 
                                         app.status === 'Completed' ? '#A6C8FF' :
                                         app.status === 'Cancelled' ? '#e06c75' : '#FFAE5D'
                                }}>
                                  {app.status}
                                </span>
                              </td>
                              <td style={{ padding: '16px 12px', display: 'flex', gap: '8px', justifyContent: 'center' }}>
                                {app.status === 'Pending' && (
                                  <button 
                                    onClick={() => handleUpdateStatus(app._id, 'Approved')}
                                    title="Approve"
                                    style={{ background: 'rgba(76, 175, 170, 0.1)', border: 'none', padding: '6px', borderRadius: '4px', color: '#4CAFAA', cursor: 'pointer' }}
                                  >
                                    <CheckCircle size={16} />
                                  </button>
                                )}
                                {app.status === 'Approved' && (
                                  <button 
                                    onClick={() => handleUpdateStatus(app._id, 'Completed')}
                                    title="Complete"
                                    style={{ background: 'rgba(166, 200, 255, 0.1)', border: 'none', padding: '6px', borderRadius: '4px', color: '#A6C8FF', cursor: 'pointer' }}
                                  >
                                    <CheckCircle size={16} />
                                  </button>
                                )}
                                {app.status !== 'Cancelled' && app.status !== 'Completed' && (
                                  <button 
                                    onClick={() => handleUpdateStatus(app._id, 'Cancelled')}
                                    title="Cancel"
                                    style={{ background: 'rgba(224, 108, 117, 0.1)', border: 'none', padding: '6px', borderRadius: '4px', color: '#e06c75', cursor: 'pointer' }}
                                  >
                                    <XCircle size={16} />
                                  </button>
                                )}
                                <button 
                                  onClick={() => handleDeleteAppointment(app._id)}
                                  title="Delete Record"
                                  style={{ background: 'rgba(224, 108, 117, 0.1)', border: 'none', padding: '6px', borderRadius: '4px', color: '#e06c75', cursor: 'pointer' }}
                                >
                                  <Trash2 size={16} />
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* TAB 3: PATIENT CLINICAL HISTORY */}
              {activeTab === 'patients' && (
                <div style={{ display: 'grid', gridTemplateColumns: selectedPatient ? '1fr 380px' : '1fr', gap: '30px', transition: 'all 0.3s' }}>
                  
                  {/* Left Side: Directory List */}
                  <div style={{ background: '#1e293b', borderRadius: '12px', border: '1px solid #334155', padding: '24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', background: '#0f172a', padding: '8px 16px', borderRadius: '8px', border: '1px solid #334155', marginBottom: '20px', maxWidth: '400px' }}>
                      <Search size={18} style={{ color: '#94a3b8', marginRight: '10px' }} />
                      <input 
                        type="text" 
                        placeholder="Search patient record directory..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ background: 'transparent', border: 'none', color: '#e2e8f0', width: '100%', outline: 'none', fontSize: '14px' }}
                      />
                    </div>

                    <div style={{ overflowX: 'auto' }}>
                      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
                        <thead>
                          <tr style={{ borderBottom: '1px solid #334155', color: '#94a3b8' }}>
                            <th style={{ padding: '12px' }}>Patient Name</th>
                            <th style={{ padding: '12px' }}>Email</th>
                            <th style={{ padding: '12px' }}>Phone</th>
                            <th style={{ padding: '12px' }}>Therapy Enrolled</th>
                            <th style={{ padding: '12px' }}>Status</th>
                            <th style={{ padding: '12px' }}>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredPatients.length === 0 ? (
                            <tr>
                              <td colSpan="6" style={{ padding: '20px', textAlign: 'center', color: '#94a3b8' }}>No clinical patient records found.</td>
                            </tr>
                          ) : (
                            filteredPatients.map((pat) => (
                              <tr key={pat._id} style={{ borderBottom: '1px solid #334155', cursor: 'pointer', background: selectedPatient?._id === pat._id ? '#334155' : 'transparent' }} onClick={() => {
                                setSelectedPatient(pat);
                                setMedicalNotes(pat.medicalNotes || '');
                              }}>
                                <td style={{ padding: '16px 12px', fontWeight: '600', color: '#ffffff' }}>{pat.name}</td>
                                <td style={{ padding: '16px 12px', color: '#94a3b8' }}>{pat.email}</td>
                                <td style={{ padding: '16px 12px' }}>{pat.phone}</td>
                                <td style={{ padding: '16px 12px', color: '#30C1C1' }}>{pat.therapiesEnrolled.join(', ')}</td>
                                <td style={{ padding: '16px 12px' }}>
                                  <span style={{
                                    padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: '600',
                                    background: pat.status === 'Active' ? 'rgba(76, 175, 170, 0.15)' : 'rgba(224, 108, 117, 0.15)',
                                    color: pat.status === 'Active' ? '#4CAFAA' : '#e06c75'
                                  }}>
                                    {pat.status}
                                  </span>
                                </td>
                                <td style={{ padding: '16px 12px', color: '#30C1C1' }}>
                                  <ChevronRight size={18} />
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Right Side: Medical History Editing Drawer */}
                  {selectedPatient && (
                    <div style={{ background: '#1e293b', borderRadius: '12px', border: '1px solid #334155', padding: '24px', display: 'flex', flexDirection: 'column', height: 'fit-content' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid #334155', paddingBottom: '12px' }}>
                        <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#ffffff', margin: 0 }}>Clinical Record Summary</h3>
                        <button 
                          onClick={() => setSelectedPatient(null)}
                          style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer', fontWeight: 'bold' }}
                        >
                          X
                        </button>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', fontSize: '14px' }}>
                        <div>
                          <span style={{ color: '#94a3b8', fontSize: '12px' }}>Patient Name</span>
                          <p style={{ margin: '2px 0 0', fontWeight: '600', color: '#ffffff' }}>{selectedPatient.name}</p>
                        </div>

                        <div>
                          <span style={{ color: '#94a3b8', fontSize: '12px' }}>Linked Email</span>
                          <p style={{ margin: '2px 0 0' }}>{selectedPatient.email}</p>
                        </div>

                        <div>
                          <span style={{ color: '#94a3b8', fontSize: '12px' }}>Enrolled Sessions</span>
                          <p style={{ margin: '2px 0 0', color: '#30C1C1', fontWeight: '500' }}>{selectedPatient.therapiesEnrolled.join(', ')}</p>
                        </div>

                        <div>
                          <span style={{ color: '#94a3b8', fontSize: '12px' }}>Session History Count</span>
                          <p style={{ margin: '2px 0 0' }}>{selectedPatient.appointmentHistory?.length || 0} visits</p>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '10px' }}>
                          <label htmlFor="notes" style={{ color: '#94a3b8', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                            <FileText size={14} /> Diagnostic & Medical Notes
                          </label>
                          <textarea 
                            id="notes"
                            rows="8"
                            value={medicalNotes}
                            onChange={(e) => setMedicalNotes(e.target.value)}
                            placeholder="Add case logs, therapist assessments, play-score, diagnostics..."
                            style={{
                              background: '#0f172a', border: '1px solid #334155', borderRadius: '6px',
                              padding: '10px', color: '#e2e8f0', resize: 'none', width: '100%', outline: 'none', fontSize: '13px', lineHeight: '1.5'
                            }}
                          />
                        </div>

                        <button 
                          onClick={() => handleUpdateNotes(selectedPatient._id)}
                          style={{
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '12px',
                            background: '#30C1C1', color: '#1e293b', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.3s'
                          }}
                        >
                          <Save size={18} /> Save Clinical Changes
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
