"use client";
import { useState, useEffect } from "react";

const BOARDS = [
  { name: "Federal Board of Intermediate & Secondary Education", abbr: "FBISE", city: "Islamabad" },
  { name: "Board of Intermediate & Secondary Education", abbr: "BISE Lahore", city: "Lahore" },
  { name: "Board of Intermediate & Secondary Education", abbr: "BISE Rawalpindi", city: "Rawalpindi" },
  { name: "Board of Intermediate & Secondary Education", abbr: "BISE Faisalabad", city: "Faisalabad" },
  { name: "Board of Intermediate & Secondary Education", abbr: "BISE Multan", city: "Multan" },
  { name: "Board of Intermediate & Secondary Education", abbr: "BISE Gujranwala", city: "Gujranwala" },
  { name: "Board of Intermediate & Secondary Education", abbr: "BISE Sargodha", city: "Sargodha" },
  { name: "Board of Intermediate & Secondary Education", abbr: "BISE Bahawalpur", city: "Bahawalpur" },
  { name: "Board of Intermediate & Secondary Education", abbr: "BISE DG Khan", city: "DG Khan" },
  { name: "Board of Intermediate & Secondary Education", abbr: "BISE Sahiwal", city: "Sahiwal" },
  { name: "Board of Intermediate & Secondary Education", abbr: "BISE Karachi", city: "Karachi" },
  { name: "Board of Intermediate & Secondary Education", abbr: "BISE Peshawar", city: "Peshawar" },
];

const GRADING_SCALE = [
  { grade: "A+", marks: "90-100%", gpa: "4.0", desc: "Exceptional" },
  { grade: "A", marks: "80-89%", gpa: "3.6-3.9", desc: "Excellent" },
  { grade: "B", marks: "70-79%", gpa: "3.0-3.5", desc: "Very Good" },
  { grade: "C", marks: "60-69%", gpa: "2.5-2.9", desc: "Good" },
  { grade: "D", marks: "50-59%", gpa: "2.0-2.4", desc: "Satisfactory" },
  { grade: "F", marks: "Below 50%", gpa: "0.0", desc: "Fail" },
];

export default function SettingsPage() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/settings").then(r => r.json()).then(d => { setSettings(d.settings || {}); setLoading(false); });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    await fetch("/api/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const updateSetting = (key: string, value: string) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  if (loading) return <div className="text-center py-8 text-gray-400">Loading settings...</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">⚙️ Settings</h1>
          <p className="text-gray-500 text-sm">School configuration and preferences</p>
        </div>
        <button onClick={handleSave} disabled={saving} className="btn-primary">
          {saving ? "Saving..." : saved ? "✅ Saved!" : "💾 Save Settings"}
        </button>
      </div>

      {/* School Info */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">🏫 School Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-medium text-gray-600">School Name</label>
            <input className="input-field" value={settings.school_name || ""} onChange={e => updateSetting("school_name", e.target.value)} />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-600">Address</label>
            <input className="input-field" value={settings.school_address || ""} onChange={e => updateSetting("school_address", e.target.value)} />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-600">Phone</label>
            <input className="input-field" value={settings.school_phone || ""} onChange={e => updateSetting("school_phone", e.target.value)} />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-600">Email</label>
            <input className="input-field" value={settings.school_email || ""} onChange={e => updateSetting("school_email", e.target.value)} />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-600">Academic Year</label>
            <input className="input-field" value={settings.academic_year || ""} onChange={e => updateSetting("academic_year", e.target.value)} />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-600">Affiliated Board</label>
            <select className="input-field" value={settings.board || ""} onChange={e => updateSetting("board", e.target.value)}>
              {BOARDS.map(b => <option key={b.abbr} value={b.abbr}>{b.abbr} - {b.city}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Notification Preferences */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">🔔 Notification Preferences</h3>
        <div className="space-y-3">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.sms_notifications === "true"}
              onChange={e => updateSetting("sms_notifications", e.target.checked ? "true" : "false")}
              className="w-4 h-4 accent-green-600"
            />
            <div>
              <p className="font-medium text-sm">📱 SMS Notifications</p>
              <p className="text-xs text-gray-500">Send notifications via SMS to parents</p>
            </div>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.whatsapp_notifications === "true"}
              onChange={e => updateSetting("whatsapp_notifications", e.target.checked ? "true" : "false")}
              className="w-4 h-4 accent-green-600"
            />
            <div>
              <p className="font-medium text-sm">💬 WhatsApp Notifications</p>
              <p className="text-xs text-gray-500">Send notifications via WhatsApp</p>
            </div>
          </label>
        </div>
      </div>

      {/* BISE Grading Scale */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">📊 BISE Grading Scale Reference</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-green-50 border-b border-green-200">
              <tr>
                <th className="text-left px-4 py-2 font-medium text-green-800">Grade</th>
                <th className="text-left px-4 py-2 font-medium text-green-800">Marks Range</th>
                <th className="text-left px-4 py-2 font-medium text-green-800">GPA</th>
                <th className="text-left px-4 py-2 font-medium text-green-800">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {GRADING_SCALE.map(g => (
                <tr key={g.grade} className="hover:bg-green-50/50">
                  <td className="px-4 py-2 font-bold text-lg">{g.grade}</td>
                  <td className="px-4 py-2">{g.marks}</td>
                  <td className="px-4 py-2 font-medium">{g.gpa}</td>
                  <td className="px-4 py-2 text-gray-600">{g.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* PEIRA Compliance */}
      <div className="card bg-amber-50 border-amber-200">
        <h3 className="text-lg font-semibold mb-2 text-amber-800">⚖️ PEIRA Compliance Notice</h3>
        <p className="text-sm text-amber-700 leading-relaxed">
          This school management system complies with the <strong>Private Educational Institutions Regulatory Authority (PEIRA)</strong> guidelines
          for record-keeping, fee management, and examination standards. All student data is maintained in accordance with PEIRA regulations
          and the <strong>Right of Access to Information Act</strong>.
        </p>
      </div>

      {/* Pakistan Educational Boards */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">🇵🇰 All 12 Pakistan Educational Boards</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {BOARDS.map(b => (
            <div key={b.abbr} className="p-3 bg-green-50 rounded-lg border border-green-100 hover:shadow-sm transition-shadow">
              <div className="flex items-center gap-2">
                <span className="text-lg">🏛️</span>
                <div>
                  <p className="font-semibold text-sm text-green-800">{b.abbr}</p>
                  <p className="text-xs text-green-600">{b.city}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
