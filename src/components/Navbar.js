import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center shadow-lg">
      <h1 className="font-bold text-xl">Sistem Presensi</h1>
      <div className="space-x-4">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `px-3 py-2 rounded-md hover:bg-blue-500 transition ${
              isActive ? "bg-blue-800" : ""
            }`
          }
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/presensi"
          className={({ isActive }) =>
            `px-3 py-2 rounded-md hover:bg-blue-500 transition ${
              isActive ? "bg-blue-800" : ""
            }`
          }
        >
          Presensi
        </NavLink>
        <NavLink
          to="/rekap-absen"
          className={({ isActive }) =>
            `px-3 py-2 rounded-md hover:bg-blue-500 transition ${
              isActive ? "bg-blue-800" : ""
            }`
          }
        >
          Rekap Absen
        </NavLink>
        <NavLink
          to="/mahasiswa"
          className={({ isActive }) =>
            `px-3 py-2 rounded-md hover:bg-blue-500 transition ${
              isActive ? "bg-blue-800" : ""
            }`
          }
        >
          Mahasiswa
        </NavLink>
      </div>
    </nav>
  );
}
