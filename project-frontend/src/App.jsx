import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [report, setReport] = useState(`Patient presents with fever, cough, and mild shortness of breath. Blood tests show elevated WBC count. Chest X-ray indicates mild infiltrates in the lower lobes. The patient has a history of asthma.`);
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // show the loading spinner briefly to reveal the polished UI on first mount
    const t = setTimeout(() => setLoading(false), 650);
    return () => clearTimeout(t);
  }, []);

  const handleSummarize = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8000/api/summarize/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ report_text: report }),
      });
      const data = await res.json();
      setSummary(data.summary || data.error);
    } catch (err) {
      setSummary("Error connecting to server");
    } finally {
      // keep spinner visible a little for polish
      setTimeout(() => setLoading(false), 350);
    }
  };

  return (
    <div className="app">
      {loading && (
        <div className="spinner-overlay" role="status" aria-live="polite">
          <div className="spinner" aria-hidden="true" />
        </div>
      )}

      <div className="card fade-in">
        <h1 className="title">Clinical Report Summarizer Demo</h1>

        <textarea
          className="report-area"
          rows="10"
          value={report}
          onChange={(e) => setReport(e.target.value)}
        />

        <div className="controls">
          <button className="btn" onClick={handleSummarize} aria-label="Summarize report">
            Summarize
          </button>
        </div>

        <h2 style={{ marginTop: "1.25rem", marginBottom: "0.5rem" }}>Patient-Friendly Summary:</h2>
        <div className="summary">{summary || <em style={{ color: "var(--muted)" }}>No summary yet — press Summarize</em>}</div>
      </div>
    </div>
  );
}

export default App;
