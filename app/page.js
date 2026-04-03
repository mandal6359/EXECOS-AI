"use client";
import { useState } from "react";

export default function Home() {
  const [task, setTask] = useState("");
  const [result, setResult] = useState("");

  const runAgent = async () => {
    const res = await fetch("/api/agent", {
      method: "POST",
      body: JSON.stringify({ task }),
    });

    const data = await res.json();
    setResult(data.result);
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>ExecOS AI</h1>

      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter your task..."
      />

      <button onClick={runAgent}>Run AI</button>

      <pre>{result}</pre>
    </div>
  );
}