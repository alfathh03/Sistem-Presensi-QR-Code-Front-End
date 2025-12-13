import { useState, useEffect } from "react";
import axios from "axios";

export default function DaftarMahasiswa() {
  const [mahasiswa, setMahasiswa] = useState([]);
  
  // State Filter
  const [kelasFilter, setKelasFilter] = useState("");
  const [matkulFilter, setMatkulFilter] = useState(""); 

  // Form input tambah mahasiswa
  const [nama, setNama] = useState("");
  const [nim, setNim] = useState("");
  const [kelas, setKelas] = useState("A");
  const [matkul, setMatkul] = useState("MPPL"); // State Baru untuk Input Form

  // Data Pilihan Mata Kuliah (Bisa dipakai di Filter & Form)
  const listMatkul = ["MPPL", "SPK", "AI", "Pemrograman Web"];

  // 1. Ambil Data dari Backend saat halaman dibuka
  useEffect(() => {
    getMahasiswa();
  }, []);

  const getMahasiswa = async () => {
    try {
      // GANTI IP INI SESUAI LAPTOP KAMU
      const response = await axios.get("http://192.168.100.133:5000/api/mahasiswa");
      setMahasiswa(response.data);
    } catch (error) {
      console.error("Gagal mengambil data mahasiswa:", error);
    }
  };

  const handleTambah = async (e) => {
    e.preventDefault();
    if (!nama || !nim) return;

    try {
      // Kirim ke Backend (Sekarang bawa data matkul)
      await axios.post("http://192.168.100.133:5000/api/mahasiswa", {
        nama,
        nim,
        kelas,
        mata_kuliah: matkul // Kirim data matkul
      });

      // Reset Form & Refresh Data
      setNama("");
      setNim("");
      setKelas("A");
      setMatkul("MPPL"); // Reset matkul ke default
      getMahasiswa(); 
      alert("Mahasiswa berhasil ditambahkan!");
      
    } catch (error) {
      console.error(error);
      alert("Gagal menambah mahasiswa (NIM mungkin sudah ada).");
    }
  };

  // Logic Filter di Sisi Client (Sekarang Filter Matkul Berfungsi!)
  const filteredData = mahasiswa.filter((m) => {
    const matchKelas = kelasFilter === "" || m.kelas === kelasFilter;
    // Cek apakah data di DB punya kolom mata_kuliah, lalu cocokkan
    const matchMatkul = matkulFilter === "" || (m.mata_kuliah && m.mata_kuliah === matkulFilter);
    
    return matchKelas && matchMatkul;
  });

  return (
    <div className="bg-gradient-to-r from-blue-200 via-indigo-200 to-purple-200 min-h-screen p-8">
      <h1 className="text-3xl font-bold text-center text-gray-700 mb-6 border-b-2 border-gray-300 pb-2 inline-block">
        Daftar Mahasiswa
      </h1>

      {/* Filter Area */}
      <div className="flex gap-4 mb-6 justify-center flex-wrap">
        <select
          value={kelasFilter}
          onChange={(e) => setKelasFilter(e.target.value)}
          className="px-4 py-2 rounded-xl border focus:ring-2 focus:ring-indigo-400 outline-none"
        >
          <option value="">Semua Kelas</option>
          <option value="A">Kelas A</option>
          <option value="B">Kelas B</option>
          <option value="C">Kelas C</option>
        </select>

        <select
          value={matkulFilter}
          onChange={(e) => setMatkulFilter(e.target.value)}
          className="px-4 py-2 rounded-xl border focus:ring-2 focus:ring-indigo-400 outline-none"
        >
          <option value="">Semua Mata Kuliah</option>
          {listMatkul.map((mk) => (
             <option key={mk} value={mk}>{mk}</option>
          ))}
        </select>
      </div>

      {/* Form Tambah Mahasiswa */}
      <div className="bg-white p-6 rounded-2xl shadow-lg max-w-4xl mx-auto mb-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Tambah Mahasiswa</h2>
        <form
          onSubmit={handleTambah}
          className="flex flex-wrap gap-4 items-end justify-center"
        >
          <input
            type="text"
            placeholder="Nama"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            className="px-4 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none w-48"
            required
          />
          <input
            type="text"
            placeholder="NIM"
            value={nim}
            onChange={(e) => setNim(e.target.value)}
            className="px-4 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none w-32"
            required
          />
          
          {/* Input Kelas */}
          <div className="flex flex-col">
            <label className="text-xs text-gray-500 ml-1 mb-1">Kelas</label>
            <select
                value={kelas}
                onChange={(e) => setKelas(e.target.value)}
                className="px-4 py-2 rounded-xl border focus:ring-2 focus:ring-indigo-400 outline-none"
            >
                <option value="A">Kelas A</option>
                <option value="B">Kelas B</option>
                <option value="C">Kelas C</option>
            </select>
          </div>

          {/* INPUT BARU: Mata Kuliah */}
          <div className="flex flex-col">
            <label className="text-xs text-gray-500 ml-1 mb-1">Mata Kuliah</label>
            <select
                value={matkul}
                onChange={(e) => setMatkul(e.target.value)}
                className="px-4 py-2 rounded-xl border focus:ring-2 focus:ring-indigo-400 outline-none"
            >
                {listMatkul.map((mk) => (
                    <option key={mk} value={mk}>{mk}</option>
                ))}
            </select>
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-xl hover:bg-blue-700 transition font-semibold h-11"
          >
            Tambah +
          </button>
        </form>
      </div>

      {/* Tabel Mahasiswa */}
      <div className="overflow-x-auto max-w-5xl mx-auto">
        <table className="min-w-full bg-white rounded-2xl shadow-lg">
          <thead className="bg-indigo-500 text-white rounded-t-2xl">
            <tr>
              <th className="py-3 px-6 text-left">Nama</th>
              <th className="py-3 px-6 text-left">NIM</th>
              <th className="py-3 px-6 text-left">Kelas</th>
              <th className="py-3 px-6 text-left">Mata Kuliah</th> {/* Kolom Baru */}
            </tr>
          </thead>
          <tbody>
            {filteredData.map((m, index) => (
              <tr
                key={index}
                className={`border-b last:border-none hover:bg-gray-100 transition`}
              >
                <td className="py-3 px-6">{m.nama}</td>
                <td className="py-3 px-6 font-mono">{m.nim}</td>
                <td className="py-3 px-6">{m.kelas}</td>
                <td className="py-3 px-6">
                    <span className="bg-blue-100 text-blue-800 py-1 px-3 rounded-full text-xs font-bold">
                        {m.mata_kuliah || "-"}
                    </span>
                </td>
              </tr>
            ))}
            {filteredData.length === 0 && (
                <tr><td colSpan="4" className="text-center py-4 text-gray-500">Belum ada data mahasiswa sesuai filter</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}