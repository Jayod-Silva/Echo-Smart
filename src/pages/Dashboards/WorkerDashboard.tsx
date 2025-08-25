
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function WorkerDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };
  return (
    <div className="text-center mt-20">
      <h1 className="text-2xl font-bold">🏠 Worker Dashboard</h1>
      <p>Email: {user?.email}</p>
      <p>Role: {user?.role}</p>
      <button
        onClick={handleLogout}
        className="bg-red-500 text-white mt-4 px-4 py-2 rounded"
      >
        Logout
      </button>
    </div>
  );
}