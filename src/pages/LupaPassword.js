import { useState } from "react";
import { Link } from "react-router-dom";

// Gunakan gambar yang sama agar tema konsisten
import loginImage from "../assets/kampus1.jpeg"; 

export default function LupaPassword() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false); // State untuk ganti tampilan ke "Sukses"

  const handleReset = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulasi Backend mengirim Email (Tunggu 2 detik)
    setTimeout(() => {
      console.log("Mengirim link reset ke:", email);
      setIsLoading(false);
      setIsSuccess(true); // Tampilkan pesan sukses
    }, 2000);
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      
      {/* BAGIAN KIRI: KONTEN */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 lg:p-24 bg-white shadow-xl z-10">
        <div className="w-full max-w-md">
          
          {/* TAMPILAN 1: FORM INPUT (Default) */}
          {!isSuccess ? (
            <>
              <div className="mb-8 text-center lg:text-left">
                <Link to="/" className="inline-flex items-center text-sm text-gray-400 hover:text-indigo-600 mb-6 transition-colors">
                  <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Kembali ke Login
                </Link>
                <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
                  Lupa Password?
                </h2>
                <p className="mt-3 text-gray-500 leading-relaxed">
                  Jangan khawatir. Masukkan email akademik yang terdaftar, dan kami akan mengirimkan instruksi reset password.
                </p>
              </div>

              <form onSubmit={handleReset} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Akademik</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                    </div>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors outline-none text-gray-800 placeholder-gray-400 bg-gray-50 focus:bg-white"
                      placeholder="dosen@kampus.ac.id"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all ${
                    isLoading ? "opacity-70 cursor-not-allowed" : "hover:-translate-y-0.5"
                  }`}
                >
                  {isLoading ? "Mengirim..." : "Kirim Link Reset"}
                </button>
              </form>
            </>
          ) : (
            
            /* TAMPILAN 2: SUKSES (Muncul setelah submit) */
            <div className="text-center animate-fade-in-up">
              <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-100 mb-6">
                <svg className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Cek Email Anda</h2>
              <p className="text-gray-500 mb-8 leading-relaxed">
                Kami telah mengirimkan link reset password ke <b>{email}</b>. Silakan periksa kotak masuk atau folder spam Anda.
              </p>
              
              <div className="space-y-3">
                 <button 
                    onClick={() => window.open("https://gmail.com", "_blank")}
                    className="w-full py-3 px-4 rounded-lg bg-gray-100 text-gray-700 font-bold hover:bg-gray-200 transition-colors"
                 >
                    Buka Email
                 </button>
                 <Link 
                    to="/" 
                    className="block w-full py-3 px-4 rounded-lg border border-indigo-600 text-indigo-600 font-bold hover:bg-indigo-50 transition-colors"
                 >
                    Kembali Login
                 </Link>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* BAGIAN KANAN: GAMBAR (Sama seperti Login) */}
      <div className="hidden lg:block relative w-1/2 bg-gray-900">
        <div 
            className="absolute inset-0 bg-cover bg-center" 
            style={{ backgroundImage: `url(${loginImage})` }}
        >
            <div className="absolute inset-0 bg-indigo-900 opacity-60 mix-blend-multiply"></div>
        </div>
        <div className="absolute bottom-0 left-0 p-12 text-white z-20">
            <h3 className="text-3xl font-bold mb-2">Keamanan Akun</h3>
            <p className="text-indigo-200">Kami menjaga privasi dan keamanan data akademik Anda dengan standar enkripsi tertinggi.</p>
        </div>
      </div>

    </div>
  );
}