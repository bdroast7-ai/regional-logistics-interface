import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import HomePage from './components/HomePage';
import OrderForm from './components/OrderForm';
import RiderDashboard from './components/RiderDashboard';
import AdminDashboard from './components/AdminDashboard';
import OrderTracking from './components/OrderTracking';
import Login from './components/Login';

function LoginWrapper() {
  const navigate = useNavigate();
  const { loginRider, loginAdmin } = useApp();

  const handleLogin = (userId: string, userType: 'admin' | 'rider') => {
    if (userType === 'admin') {
      loginAdmin();
    } else {
      loginRider(userId);
    }
  };

  return <Login onLogin={handleLogin} onBack={() => navigate('/')} />;
}

function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/order" element={<OrderForm />} />
          <Route path="/login" element={<LoginWrapper />} />
          <Route path="/rider" element={<RiderDashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/track/:orderId" element={<OrderTracking />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;
