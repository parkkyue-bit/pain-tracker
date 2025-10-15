import React, { useState } from "react";
import {
  LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";

export default function PainTrackerApp() {
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({ date: "", area: "", level: "", note: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = () => {
    if (!form.date || !form.area || form.level === "") return;
    setRecords([...records, { ...form, level: parseInt(form.level) }]);
    setForm({ date: "", area: "", level: "", note: "" });
  };

  return (
    <div style={{ padding: "20px", maxWidth: "700px", margin: "0 auto", fontFamily: "sans-serif" }}>
      <h1>💊 통증 기록 앱 (Pain Tracker)</h1>
      <div style={{ border: "1px solid #ddd", padding: "15px", borderRadius: "8px", marginBottom: "20px" }}>
        <div style={{ marginBottom: "10px" }}>
          <label>날짜</label><br />
          <input type="date" name="date" value={form.date} onChange={handleChange} />
        </div>
        <div style={{ marginBottom: "10px" }}>
          <label>통증 부위</label><br />
          <input name="area" placeholder="예: 허리, 무릎, 어깨" value={form.area} onChange={handleChange} />
        </div>
        <div style={{ marginBottom: "10px" }}>
          <label>통증 강도 (0~10)</label><br />
          <input type="number" name="level" min="0" max="10" value={form.level} onChange={handleChange} />
        </div>
        <div style={{ marginBottom: "10px" }}>
          <label>메모</label><br />
          <textarea name="note" placeholder="예: 아침 운동 후 통증 증가" value={form.note} onChange={handleChange} />
        </div>
        <button onClick={handleAdd} style={{ padding: "8px 12px", backgroundColor: "#007bff", color: "#fff", border: "none", borderRadius: "4px" }}>
          기록 저장
        </button>
      </div>

      {records.length > 0 && (
        <div>
          <h3>📊 통증 강도 변화 추이</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={records}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis domain={[0, 10]} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="level" stroke="#0072B2" name="통증 강도" />
            </LineChart>
          </ResponsiveContainer>

          <h3>🗂️ 기록 목록</h3>
          <ul>
            {records.map((r, i) => (
              <li key={i}>
                <strong>{r.date}</strong> | {r.area} | 강도 {r.level} | {r.note}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
