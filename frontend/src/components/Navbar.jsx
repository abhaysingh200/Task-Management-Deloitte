import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');
  const user = localStorage.getItem('user');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (!token) return null;

  return (
    <nav className="bg-blue-600 shadow text-white">
      <div className="container mx-auto px-4">
        <div className="flex justify-between h-16 items-center">
          <div className="flex space-x-4 items-center">
            <Link to="/dashboard" className="text-xl font-bold">TeamFlow</Link>
            <div className="hidden md:flex space-x-4 ml-6">
              <Link to="/dashboard" className="hover:text-blue-200">Dashboard</Link>
              {role === 'ADMIN' && (
                <Link to="/users" className="hover:text-blue-200">Users</Link>
              )}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span>Hi, {user}</span>
            <button 
              onClick={handleLogout}
              className="bg-blue-700 hover:bg-blue-800 px-3 py-1 rounded"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
