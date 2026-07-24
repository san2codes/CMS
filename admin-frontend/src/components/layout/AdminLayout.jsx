import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../../features/auth/authSlice";

const AdminLayout = () => {
  const dispatch = useDispatch();

  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-6">
        <h1 className="text-2xl font-bold mb-10">CMS Admin</h1>

        <nav className="space-y-3">
          <NavLink to="/" className="block hover:text-blue-400">
            Dashboard
          </NavLink>

          <NavLink to="/pages" className="block hover:text-blue-400">
            Pages
          </NavLink>

          <button onClick={handleLogout} className="mt-10 text-red-400">
            Logout
          </button>
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 bg-gray-100 p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
