import { useState, useEffect } from "react";
import axios from "axios";

// Dropdown Options
const samplePertemuan = ["1", "2", "3", "4", "5"]; // (Opsional: Nanti bisa dinamis juga)
const sampleMatkul = ["Pemrograman Web", "Basis Data", "Matematika", "Fisika"]; // Sesuaikan dengan DB
const sampleKelas = ["A", "B", "C"];

export default function RekapAbsen() {
  // State Filter
  const [pertemuan, setPertemuan] = useState("");
  const [matkul, setMatkul] = useState("");
  const [kelas, setKelas] = useState("");

  // State Data dari DB
  const [dataAbsensi, setDataAbsensi] = useState([]);

  // 1. Ambil Data Real dari Backend
  useEffect(() => {
    getRekapData();
  }, []);

  const getRekapData = async () => {
    try {
      // GANTI IP INI SESUAI LAPTOP KAMU
      const response = await axios.get("http://192.168.100.133:5000/api/absen");
      setDataAbsensi(response.data);
    } catch (error) {
      console.error("Gagal mengambil rekap absen:", error);
    }
  };

  // 2. Logic Filter Data Sesuai Dropdown
  const filteredRekap = dataAbsensi.filter((item) => {
    // Logic: Jika dropdown kosong, tampilkan semua. Jika ada isi, harus cocok.
    
    // Filter Mata Kuliah
    const matchMatkul = matkul === "" || item.mata_kuliah === matkul;
    
    // Filter Kelas
    const matchKelas = kelas === "" || item.kelas === kelas;

    // Filter Pertemuan (Opsional: Jika kamu belum simpan kolom 'pertemuan' di DB, abaikan filter ini atau gunakan logika Tanggal)
    // Sementara kita loloskan dulu filternya agar data tampil
    const matchPertemuan = true; 

    return matchMatkul && matchKelas && matchPertemuan;
  });

  return (
    <div className="bg-gradient-to-r from-blue-200 via-indigo-200 to-purple-200 min-h-screen p-8">
      <h1 className="text-3xl font-bold text-center text-gray-700 mb-6 border-b-2 border-gray-300 pb-2 inline-block">
        Rekap Absen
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
      <div className="overflow-x-auto max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-indigo-500 text-white">
            <tr>
              <th className="py-3 px-6 text-left">No</th>
              <th className="py-3 px-6 text-left">NIM</th>
              <th className="py-3 px-6 text-left">Nama</th>
              <th className="py-3 px-6 text-left">Mata Kuliah</th>
              <th className="py-3 px-6 text-left">Waktu</th>
              <th className="py-3 px-6 text-left">Status</th>
              <th className="py-3 px-6 text-left">Metode</th>
            </tr>
          </thead>
          <tbody>
            {filteredRekap.length > 0 ? (
              filteredRekap.map((m, index) => (
                <tr
                  key={index}
                  className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}
                >
                  <td className="py-3 px-6">{index + 1}</td>
                  <td className="py-3 px-6 font-mono">{m.nim}</td>
                  <td className="py-3 px-6 font-semibold">{m.nama}</td>
                  <td className="py-3 px-6">{m.mata_kuliah}</td>
                  <td className="py-3 px-6 text-sm text-gray-500">{m.jam_masuk}</td>
                  <td className="py-3 px-6">
                    <span className="bg-green-100 text-green-700 py-1 px-3 rounded-full text-sm font-bold">
                      {m.status}
                    </span>
                  </td>
                  <td className="py-3 px-6 text-sm text-gray-500">
                    {m.metode_absen === 'QR_SCAN' ? '📱 QR' : '👨‍🏫 Manual'}
                  </td>
                </tr>
              ))
            ) : (
                <tr>
                    <td colSpan="7" className="text-center py-6 text-gray-500">
                        Tidak ada data absen yang cocok dengan filter.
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