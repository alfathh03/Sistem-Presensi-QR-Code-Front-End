import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

// IMPORT GAMBAR DARI ASSETS
import loginImage from "../assets/kampus1.jpeg"; 

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const submitLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      console.log("Login Dosen...", { email, password });
      setIsLoading(false);
      navigate("/dashboard");
    }, 1500);
  };

  return (
    <div className="min-h-screen flex bg-gray-50 font-sans">
      
      {/* ======================================================= */}
      {/* BAGIAN KIRI: FORM LOGIN */}
      {/* ======================================================= */}
      <div className="w-full lg:w-1/2 flex flex-col justify-between p-8 lg:p-16 bg-white shadow-2xl z-10 relative">
        
        {/* 1. Header Logo */}
        <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
            </div>
            <span className="text-xl font-bold text-gray-800 tracking-tight">SIAKAD<span className="text-indigo-600">PRO</span></span>
        </div>

        {/* 2. Main Form */}
        <div className="w-full max-w-md mx-auto">
          <div className="mb-10">
            <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight mb-2">
              Selamat Datang
            </h1>
            <p className="text-gray-500">
              Silakan masuk ke Portal Dosen untuk memulai.
            </p>
          </div>

          <form onSubmit={submitLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email Akademik</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-600 transition-colors" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                </div>
                <input
                  type="email"
                  className="w-full pl-10 pr-4 py-3.5 border border-gray-300 rounded-xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 transition-all outline-none text-gray-800 placeholder-gray-400 bg-white"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@kampus.ac.id"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-semibold text-gray-700">Password</label>
                <Link 
                  to="/lupa-password"
                  className="text-sm text-indigo-600 hover:text-indigo-800 font-medium hover:underline transition-colors"
                >
                  Lupa password?
                </Link>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-600 transition-colors" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <input
                  type="password"
                  className="w-full pl-10 pr-4 py-3.5 border border-gray-300 rounded-xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 transition-all outline-none text-gray-800 placeholder-gray-400 bg-white"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full flex justify-center py-4 px-4 border border-transparent rounded-xl shadow-lg shadow-indigo-200 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all transform hover:-translate-y-0.5 ${
                isLoading ? "opacity-70 cursor-not-allowed" : ""
              }`}
            >
              {isLoading ? (
                <span className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Masuk Sistem...
                </span>
              ) : "Masuk Dashboard"}
            </button>
          </form>
        </div>

        {/* 3. Footer Links (SUDAH DIPERBAIKI) */}
        <div className="text-center lg:text-left mt-8">
            <p className="text-xs text-gray-400 flex items-center justify-center lg:justify-start gap-4">
               <span>© 2024 SIAKAD PRO</span>
               <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
               
               {/* Gunakan button type="button" agar valid dan tidak error */}
               <button type="button" className="hover:text-indigo-600 transition bg-transparent border-none cursor-pointer p-0 text-xs text-gray-400">
                 Bantuan
               </button>
               
               <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
               
               <button type="button" className="hover:text-indigo-600 transition bg-transparent border-none cursor-pointer p-0 text-xs text-gray-400">
                 Privasi
               </button>
            </p>
        </div>
      </div>

      {/* ======================================================= */}
      {/* BAGIAN KANAN: GAMBAR */}
      {/* ======================================================= */}
      <div className="hidden lg:block relative w-1/2 bg-gray-900 overflow-hidden">
        <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-[20s] hover:scale-105" 
            style={{ backgroundImage: `url(${loginImage})` }}
        ></div>
        
        <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/90 via-indigo-900/50 to-transparent"></div>
        
        <div className="absolute bottom-0 left-0 right-0 p-16 z-20">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-3xl shadow-2xl">
                <div className="flex items-center gap-2 mb-4">
                    <span className="px-3 py-1 bg-indigo-500/20 text-indigo-200 text-xs font-bold rounded-full border border-indigo-400/30">
                        VERSI 2.0
                    </span>
                    <span className="text-gray-300 text-xs tracking-widest uppercase">Academic System</span>
                </div>
                
                <h3 className="text-3xl font-bold text-white mb-3 leading-tight">
                    "Excellence in Digital Education Management"
                </h3>
                <p className="text-indigo-100 text-sm leading-relaxed opacity-90">
                    Sistem terintegrasi untuk mengelola kehadiran, nilai, dan aktivitas akademik secara real-time. Efisiensi tinggi untuk Dosen modern.
                </p>

                <div className="flex gap-2 mt-6">
                    <div className="w-8 h-1 bg-white rounded-full"></div>
                    <div className="w-2 h-1 bg-white/30 rounded-full"></div>
                    <div className="w-2 h-1 bg-white/30 rounded-full"></div>
                </div>
            </div>
        </div>
      </div>

    </div>
  );
}