import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 bg-blue-700 text-white p-6 space-y-4">
      <h2 className="text-2xl font-bold mb-6">ABSENSI</h2>

      <Link to="/dashboard" className="block hover:opacity-80">
        Dashboard
      </Link>

      <Link to="/presensi" className="block hover:opacity-80">
        Presensi
      </Link>

      <Link to="/mahasiswa" className="block hover:opacity-80">
        Daftar Mahasiswa
      </Link>

      <Link to="/rekap-absen" className="block hover:opacity-80">
        Rekap Absen
      </Link>


      <Link to="/" className="block mt-6 text-red-300 hover:text-red-200">
        Logout
      </Link>
    </div>
  );
}
