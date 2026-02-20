"use client";
import { useState } from "react";

export default function JournalPage() {
  const [note, setNote] = useState("");
  const [entries, setEntries] = useState<string[]>([]);

  const addEntry = () => {
    if (!note) return;
    setEntries([...entries, note]);
    setNote("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Trading Journal</h1>

      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="เขียนบันทึกของคุณ..."
        rows={4}
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <button onClick={addEntry}>บันทึก</button>

      <ul>
        {entries.map((entry, index) => (
          <li key={index}>{entry}</li>
        ))}
      </ul>
    </div>
  );
}