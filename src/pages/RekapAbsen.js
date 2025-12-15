import { useState, useEffect } from "react";
import axios from "axios";

// Dropdown Options (Sesuaikan dengan kebutuhan)
const samplePertemuan = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14"]; 
const sampleMatkul = ["Pemrograman Web", "Basis Data", "Matematika", "Fisika"]; 
const sampleKelas = ["A", "B", "C"];

export default function RekapAbsen() {
  const [pertemuan, setPertemuan] = useState("");
  const [matkul, setMatkul] = useState("");
  const [kelas, setKelas] = useState("");
  const [dataAbsensi, setDataAbsensi] = useState([]);

  // GANTI IP INI SESUAI LAPTOP KAMU
  const myIP = "192.168.1.9"; 

  useEffect(() => {
    getRekapData();
  }, []);

  const getRekapData = async () => {
    try {
      const response = await axios.get(`http://${myIP}:5000/api/absen`);
      setDataAbsensi(response.data);
    } catch (error) {
      console.error("Gagal mengambil rekap absen:", error);
    }
  };

  // ==> FUNGSI BARU: HAPUS ABSEN
  const deleteAbsen = async (uuid, nama) => {
      // 1. Konfirmasi Dulu
      const confirmDelete = window.confirm(`Apakah Anda yakin ingin menghapus absensi ${nama}? (Tindakan ini tidak bisa dibatalkan)`);
      
      if (confirmDelete) {
          try {
              // 2. Panggil API Delete Backend
              await axios.delete(`http://${myIP}:5000/api/absen/${uuid}`);
              
              // 3. Refresh Data (Supaya barisnya hilang tanpa reload page)
              getRekapData();
              alert("Data berhasil dihapus!");
          } catch (error) {
              console.log(error);
              alert("Gagal menghapus data.");
          }
      }
  };

  // Logika Filter
  const filteredRekap = dataAbsensi.filter((item) => {
    const matchMatkul = matkul === "" || item.mata_kuliah === matkul;
    const matchKelas = kelas === "" || item.kelas === kelas;
    
    let matchPertemuan = true;
    if (pertemuan !== "") {
        if (!item.pertemuan) {
            matchPertemuan = false; 
        } else {
            matchPertemuan = String(item.pertemuan) === String(pertemuan);
        }
    }

    return matchMatkul && matchKelas && matchPertemuan;
  });

  return (
    <div className="bg-gradient-to-r from-blue-200 via-indigo-200 to-purple-200 min-h-screen p-8">
      <h1 className="text-3xl font-bold text-center text-gray-700 mb-6 border-b-2 border-gray-300 pb-2 inline-block">
        Rekap Absen & Moderasi
      </h1>

      {/* Pilihan Filter */}
      <div className="flex gap-4 mb-6 justify-center flex-wrap">
        <select
          value={pertemuan}
          onChange={(e) => setPertemuan(e.target.value)}
          className="px-4 py-2 rounded-xl border focus:ring-2 focus:ring-indigo-400 outline-none"
        >
          <option value="">Semua Pertemuan</option>
          {samplePertemuan.map((p) => (
            <option key={p} value={p}>
              Pertemuan {p}
            </option>
          ))}
        </select>

        <select
          value={matkul}
          onChange={(e) => setMatkul(e.target.value)}
          className="px-4 py-2 rounded-xl border focus:ring-2 focus:ring-indigo-400 outline-none"
        >
          <option value="">Semua Mata Kuliah</option>
          {sampleMatkul.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>

        <select
          value={kelas}
          onChange={(e) => setKelas(e.target.value)}
          className="px-4 py-2 rounded-xl border focus:ring-2 focus:ring-indigo-400 outline-none"
        >
          <option value="">Semua Kelas</option>
          {sampleKelas.map((k) => (
            <option key={k} value={k}>
              Kelas {k}
            </option>
          ))}
        </select>
      </div>

      {/* Tabel rekap */}
      <div className="overflow-x-auto max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="py-3 px-4 text-left">No</th>
              <th className="py-3 px-4 text-left">NIM</th>
              <th className="py-3 px-4 text-left">Nama</th>
              <th className="py-3 px-4 text-center">Pertemuan</th>
              <th className="py-3 px-4 text-left">Mata Kuliah</th>
              <th className="py-3 px-4 text-left">Waktu</th>
              <th className="py-3 px-4 text-left">Status</th>
              <th className="py-3 px-4 text-left">Metode</th>
              {/* ==> KOLOM BARU: AKSI */}
              <th className="py-3 px-4 text-center">Aksi</th> 
            </tr>
          </thead>
          <tbody className="text-gray-700">
            {filteredRekap.length > 0 ? (
              filteredRekap.map((m, index) => (
                <tr
                  key={m.uuid} // Gunakan UUID sebagai key agar lebih stabil
                  className={`border-b border-gray-100 hover:bg-gray-50 ${index % 2 === 0 ? "bg-white" : "bg-gray-50"}`}
                >
                  <td className="py-3 px-4">{index + 1}</td>
                  <td className="py-3 px-4 font-mono font-bold text-indigo-600">{m.nim}</td>
                  <td className="py-3 px-4 font-semibold">{m.nama || "-"}</td>
                  <td className="py-3 px-4 text-center font-bold">
                    <span className="bg-indigo-100 text-indigo-700 py-1 px-3 rounded-md text-xs">
                        {m.pertemuan || "-"}
                    </span>
                  </td>
                  <td className="py-3 px-4">{m.mata_kuliah}</td>
                  <td className="py-3 px-4 text-sm text-gray-500">{m.jam_masuk}</td>
                  <td className="py-3 px-4">
                    <span className="bg-green-100 text-green-700 py-1 px-3 rounded-full text-xs font-bold uppercase tracking-wider">
                      {m.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-500">
                    {m.metode_absen === 'QR_SCAN' ? '📱 QR' : '👨‍🏫 Manual'}
                  </td>
                  
                  {/* ==> TOMBOL HAPUS */}
                  <td className="py-3 px-4 text-center">
                    <button
                        onClick={() => deleteAbsen(m.uuid, m.nim)}
                        className="bg-red-50 text-red-600 hover:bg-red-600 hover:text-white p-2 rounded-lg transition-colors duration-200 group"
                        title="Hapus Absensi (Tipsen)"
                    >
                        {/* Ikon Sampah */}
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </button>
                  </td>

                </tr>
              ))
            ) : (
                <tr>
                    <td colSpan="9" className="text-center py-8 text-gray-500">
                        <div className="flex flex-col items-center justify-center">
                            <svg className="w-12 h-12 text-gray-300 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                            </svg>
                            <p>Tidak ada data absen yang cocok.</p>
                        </div>
                    </td>
                </tr>
            )}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  );
} 