import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={{ 
      background: 'white', 
      padding: '1rem 2rem', 
      boxShadow: 'var(--shadow-sm)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '2rem'
    }}>
      <h2 style={{ color: 'var(--primary-color)', margin: 0 }}>PlagiarismCheck</h2>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        {user && (
          <>
            <span style={{ color: 'var(--text-secondary)' }}>
                {user.name} ({user.role})
            </span>
            <button onClick={handleLogout} className="btn" style={{ background: '#f1f5f9', color: 'var(--text-primary)' }}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
