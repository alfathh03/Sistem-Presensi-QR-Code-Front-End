import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import LupaPassword from "./pages/LupaPassword"; // 1. IMPORT INI
import DashboardLayout from "./pages/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Presensi from "./pages/Presensi";
import RekapAbsen from "./pages/RekapAbsen";
import Mahasiswa from "./pages/DaftarMahasiswa";
import MasukPresensi from "./pages/MasukPresensi";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Halaman Login */}
        <Route path="/" element={<Login />} />

        {/* 2. TAMBAHKAN ROUTE BARU INI 👇 */}
        <Route path="/lupa-password" element={<LupaPassword />} />

        {/* ROUTE UNTUK SCAN QR */}
        <Route path="/masuk-presensi" element={<MasukPresensi />} />

        {/* DashboardLayout dengan nested route */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="presensi" element={<Presensi />} />
          <Route path="rekap-absen" element={<RekapAbsen />} />
          <Route path="mahasiswa" element={<Mahasiswa />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}