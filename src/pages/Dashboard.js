// src/pages/Dashboard.js
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const sampleData = [
  { name: "Senin", hadir: 20 },
  { name: "Selasa", hadir: 18 },
  { name: "Rabu", hadir: 22 },
  { name: "Kamis", hadir: 19 },
  { name: "Jumat", hadir: 21 },
];

export default function Dashboard() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold text-gray-700 mb-4">Grafik Kehadiran Mingguan</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={sampleData} margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="hadir" fill="url(#colorBar)" radius={[5, 5, 0, 0]} />
          <defs>
            <linearGradient id="colorBar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6b5b95" stopOpacity={0.9} />
              <stop offset="100%" stopColor="#b8a9c9" stopOpacity={0.6} />
            </linearGradient>
          </defs>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
