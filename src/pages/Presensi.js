import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import axios from "axios";

export default function Presensi() {
  const [matakuliah, setMatakuliah] = useState("");
  const [kelas, setKelas] = useState("");
  // ==> BARU: State untuk Pertemuan
  const [pertemuan, setPertemuan] = useState(1);
  const [waktu, setWaktu] = useState(5);
  
  const [qrData, setQrData] = useState("");

  // State Manual Absen
  const [nimMahasiswa, setNimMahasiswa] = useState("");
  const [loadingManual, setLoadingManual] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [lastAddedNim, setLastAddedNim] = useState("");

  const handleBuatPresensi = (e) => {
    e.preventDefault();
    const timestamp = Date.now();
    
    // PAKAI IP SESUAI LAPTOP 
    const myIP = "192.168.1.9"; 
    
    const baseURL = `http://${myIP}:3000/masuk-presensi`;

    // ==> UPDATE: Menambahkan &pertemuan=${pertemuan} ke dalam URL QR
    const url = `${baseURL}?mk=${encodeURIComponent(matakuliah)}&kelas=${encodeURIComponent(kelas)}&pertemuan=${pertemuan}&exp=${waktu}&t=${timestamp}`;

    setQrData(url);
  };

  const handleManualAbsen = async (e) => {
    e.preventDefault();
    if (!nimMahasiswa) return;

    setLoadingManual(true);

    const dataAbsen = {
      mk: matakuliah,
      kelas: kelas,
      // ==> UPDATE: Kirim data pertemuan ke backend
      pertemuan: pertemuan,
      nim: nimMahasiswa,
      status: "Hadir",
      metode: "MANUAL_DOSEN",
    };

    try {
      const myIP = "192.168.100.133";
      await axios.post(`http://${myIP}:5000/api/absen`, dataAbsen);
      
      setLastAddedNim(nimMahasiswa);
      setNimMahasiswa("");
      setShowModal(true);
      
    } catch (err) {
      console.error(err);
      const pesan = err.response?.data?.msg || "Gagal absen manual.";
      alert(pesan);
    }

    setLoadingManual(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8 flex flex-col items-center">
      <div className="bg-white p-6 shadow-lg rounded-xl w-full max-w-3xl relative z-10">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Buat Presensi QR
        </h1>
        <form onSubmit={handleBuatPresensi} className="space-y-4">
          <div>
            <label className="font-semibold block mb-1">Mata Kuliah</label>
            <input type="text" className="w-full px-3 py-2 border rounded-lg" value={matakuliah} onChange={(e) => setMatakuliah(e.target.value)} required />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
                <label className="font-semibold block mb-1">Kelas</label>
                <input type="text" className="w-full px-3 py-2 border rounded-lg" value={kelas} onChange={(e) => setKelas(e.target.value)} required />
            </div>
            {/* ==> BARU: Input untuk Pertemuan */}
            <div>
                <label className="font-semibold block mb-1">Pertemuan Ke-</label>
                <input 
                  type="number" 
                  className="w-full px-3 py-2 border rounded-lg" 
                  value={pertemuan} 
                  min={1} 
                  onChange={(e) => setPertemuan(e.target.value)} 
                  required 
                />
            </div>
          </div>

          <div>
            <label className="font-semibold block mb-1">Durasi Sesi (Menit)</label>
            <input 
              type="number" 
              className="w-full px-3 py-2 border rounded-lg" 
              value={waktu} 
              min={1} 
              onChange={(e) => setWaktu(parseInt(e.target.value) || 0)} 
              required 
            />
          </div>

          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg font-bold">Generate QR Baru</button>
        </form>
      </div>

      {qrData && (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl px-4 pb-10 relative z-10">
          <div className="bg-white p-6 rounded-xl shadow-md flex flex-col items-center">
            <h3 className="text-lg font-bold mb-4">Scan QR Code</h3>
            <QRCodeCanvas value={qrData} size={250} />
            <p className="mt-4 text-sm text-gray-500 font-mono bg-gray-100 p-2 rounded break-all">
              Log URL: {qrData.split('?')[1]}
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md h-fit">
            <h3 className="text-lg font-bold mb-4 border-b pb-2">Input Manual (Dosen)</h3>
            <form onSubmit={handleManualAbsen} className="space-y-4">
              <input type="text" className="w-full px-3 py-2 border rounded-lg" value={nimMahasiswa} onChange={(e) => setNimMahasiswa(e.target.value)} placeholder="NIM Mahasiswa" required />
              <button type="submit" disabled={loadingManual} className="w-full bg-green-600 text-white py-2 rounded-lg font-bold">
                 {loadingManual ? "Menyimpan..." : "Absenkan Manual"}
              </button>
            </form>
          </div>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center z-[999] bg-black bg-opacity-50">
          <div className="bg-white p-8 rounded-2xl shadow-2xl text-center max-w-sm relative z-[1000]">
            <h3 className="text-2xl font-bold text-gray-800">Berhasil!</h3>
            <p className="text-gray-600 my-4">Mahasiswa NIM {lastAddedNim} berhasil absen.</p>
            <button onClick={() => setShowModal(false)} className="bg-green-600 text-white py-2 px-4 rounded-lg">Tutup</button>
          </div>
        </div>
      )}
    </div>
  );
}