import { useState } from "react";

const GROQ_API_KEY = "const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;";

export default function App() {
  const [situation, setSituation] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function prepMe() {
    if (!situation.trim()) return;
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${GROQ_API_KEY}`
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          max_tokens: 1000,
          messages: [
            {
              role: "system",
              content: "You are a ruthless negotiation coach. Give ONLY three things: 1. OPENING LINE: exact words to say. 2. THEIR PUSHBACK: most likely resistance. 3. YOUR COUNTER: exactly what to say back. No fluff."
            },
            {
              role: "user",
              content: situation
            }
          ]
        })
      });

      const data = await response.json();
      setResult(data.choices[0].message.content);
    } catch (err) {
      setResult("Something went wrong. Check your API key and try again.");
    }

    setLoading(false);
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0a",
      color: "#fff",
      fontFamily: "system-ui, sans-serif",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "2rem"
    }}>
      <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>Vantage</h1>
      <p style={{ color: "#888", marginBottom: "2rem" }}>What's the situation?</p>

      <textarea
        value={situation}
        onChange={e => setSituation(e.target.value)}
        placeholder="e.g. Got offer for 12 LPA, I want 16. It's a startup, I have one other offer at 13."
        style={{
          width: "100%",
          maxWidth: "600px",
          height: "140px",
          background: "#1a1a1a",
          border: "1px solid #333",
          borderRadius: "8px",
          color: "#fff",
          padding: "1rem",
          fontSize: "1rem",
          resize: "vertical"
        }}
      />

      <button
        onClick={prepMe}
        disabled={loading}
        style={{
          marginTop: "1rem",
          padding: "0.75rem 2rem",
          background: loading ? "#333" : "#fff",
          color: "#000",
          border: "none",
          borderRadius: "8px",
          fontSize: "1rem",
          cursor: loading ? "not-allowed" : "pointer",
          fontWeight: "bold"
        }}
      >
        {loading ? "Thinking..." : "Prep Me"}
      </button>

      {result && (
        <div style={{
          marginTop: "2rem",
          maxWidth: "600px",
          width: "100%",
          background: "#1a1a1a",
          border: "1px solid #333",
          borderRadius: "8px",
          padding: "1.5rem",
          whiteSpace: "pre-wrap",
          lineHeight: "1.7",
          fontSize: "0.95rem"
        }}>
          {result}
        </div>
      )}
    </div>
  );
}