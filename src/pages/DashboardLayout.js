import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { FaClipboardList, FaRegListAlt, FaUsers, FaTachometerAlt, FaSignOutAlt } from "react-icons/fa";

export default function DashboardLayout() {
  const navigate = useNavigate();

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: <FaTachometerAlt /> },
    { name: "Presensi", path: "/dashboard/presensi", icon: <FaClipboardList /> },
    { name: "Rekap Absen", path: "/dashboard/rekap-absen", icon: <FaRegListAlt /> },
    { name: "Daftar Mahasiswa", path: "/dashboard/mahasiswa", icon: <FaUsers /> },
  ];

  const handleLogout = () => {
    // Tambahkan logic logout jika ada auth (misal clear token)
    navigate("/"); // Kembali ke halaman login
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-r from-blue-200 via-indigo-200 to-purple-200">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg rounded-tr-3xl rounded-br-3xl p-6 flex flex-col justify-between">
        <div>
          <h1 className="text-2xl font-bold text-indigo-700 mb-8 text-center">Menu</h1>
          <nav className="space-y-4">
            {menuItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/dashboard"} // Hanya path /dashboard yang "end"
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl shadow font-semibold text-white transition transform hover:scale-105 ${
                    isActive
                      ? "bg-purple-600" // Warna ungu saat aktif
                      : "bg-gray-500 hover:bg-gray-600" // Warna abu-abu saat nonaktif
                  }`
                }
              >
                <span className="text-lg">{item.icon}</span>
                <span>{item.name}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Tombol Logout */}
        <div className="text-center mt-6">
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-xl font-semibold transition"
          >
            <FaSignOutAlt />
            Logout
          </button>
          <p className="text-gray-500 text-sm mt-2">© 2025 PresensiApp</p>
        </div>
      </div>

      {/* Konten utama */}
      <div className="flex-1 p-8">
        <Outlet />
      </div>
    </div>
  );
}
