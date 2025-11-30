import { useState } from "react";

const API_URL = "http://localhost:5001/api/beauty-advice";

export default function BeautyAdvisor() {
  const [skinType, setSkinType] = useState("");
  const [concerns, setConcerns] = useState("");
  const [tone, setTone] = useState("");
  const [budget, setBudget] = useState("");
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState(null);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAdvice(null);
    setError("");

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ skinType, concerns, tone, budget }),
      });

      if (!res.ok) {
        throw new Error("Server error");
      }

      const data = await res.json();
      setAdvice(data);
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto" }}>
      <form onSubmit={handleSubmit} style={{ marginBottom: "2rem" }}>
        <label style={{ display: "block", marginBottom: "0.5rem" }}>
          Skin type
        </label>
        <select
          value={skinType}
          onChange={(e) => setSkinType(e.target.value)}
          style={{ width: "100%", marginBottom: "1rem", padding: "0.5rem" }}
        >
          <option value="">Select your skin type</option>
          <option value="dry">Dry</option>
          <option value="oily">Oily</option>
          <option value="combination">Combination</option>
          <option value="normal">Normal</option>
          <option value="sensitive">Sensitive</option>
        </select>

        <label style={{ display: "block", marginBottom: "0.5rem" }}>
          Main concerns
        </label>
        <textarea
          value={concerns}
          onChange={(e) => setConcerns(e.target.value)}
          placeholder="acne, redness, fine lines, dark spots..."
          rows={3}
          style={{ width: "100%", marginBottom: "1rem", padding: "0.5rem" }}
        />

        <label style={{ display: "block", marginBottom: "0.5rem" }}>
          Skin tone / shades you like
        </label>
        <input
          value={tone}
          onChange={(e) => setTone(e.target.value)}
          placeholder="fair neutral, olive, medium warm, etc."
          style={{ width: "100%", marginBottom: "1rem", padding: "0.5rem" }}
        />

        <label style={{ display: "block", marginBottom: "0.5rem" }}>
          Budget (optional)
        </label>
        <input
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          placeholder="drugstore, mid, high-end"
          style={{ width: "100%", marginBottom: "1rem", padding: "0.5rem" }}
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "0.75rem 1.5rem",
            borderRadius: "999px",
            border: "none",
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          {loading ? "Thinking..." : "Get my routine 💄"}
        </button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {advice && (
        <div style={{ display: "grid", gap: "1.5rem" }}>
          {/* Morning routine */}
          {advice.morning_routine && (
            <section
              style={{
                background: "#fff7fb",
                padding: "1rem 1.25rem",
                borderRadius: "0.75rem",
                boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
              }}
            >
              <h2 style={{ marginBottom: "0.75rem" }}>🌞 Morning routine</h2>
              <ul style={{ paddingLeft: "1.2rem", margin: 0 }}>
                {advice.morning_routine.map((item) => (
                  <li key={item.step} style={{ marginBottom: "0.5rem" }}>
                    <strong>
                      {item.step}. {item.title}
                    </strong>
                    <p style={{ margin: "0.25rem 0" }}>{item.description}</p>
                    {item.product_tips && (
                      <small style={{ color: "#555" }}>
                        {item.product_tips}
                      </small>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Evening routine */}
          {advice.evening_routine && (
            <section
              style={{
                background: "#f3f8ff",
                padding: "1rem 1.25rem",
                borderRadius: "0.75rem",
                boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
              }}
            >
              <h2 style={{ marginBottom: "0.75rem" }}>🌙 Evening routine</h2>
              <ul style={{ paddingLeft: "1.2rem", margin: 0 }}>
                {advice.evening_routine.map((item) => (
                  <li key={item.step} style={{ marginBottom: "0.5rem" }}>
                    <strong>
                      {item.step}. {item.title}
                    </strong>
                    <p style={{ margin: "0.25rem 0" }}>{item.description}</p>
                    {item.product_tips && (
                      <small style={{ color: "#555" }}>
                        {item.product_tips}
                      </small>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Makeup advice */}
          {advice.makeup_advice && (
            <section
              style={{
                background: "#fffdf5",
                padding: "1rem 1.25rem",
                borderRadius: "0.75rem",
                boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
              }}
            >
              <h2 style={{ marginBottom: "0.75rem" }}>💋 Makeup advice</h2>

              {/* Foundation */}
              {advice.makeup_advice.foundation && (
                <div style={{ marginBottom: "0.75rem" }}>
                  <h3 style={{ marginBottom: "0.25rem" }}>Foundation</h3>
                  <p style={{ margin: "0.25rem 0" }}>
                    {advice.makeup_advice.foundation.description}
                  </p>
                  <small style={{ color: "#555" }}>
                    {advice.makeup_advice.foundation.shade_tips}
                  </small>
                </div>
              )}

              {/* Blush */}
              {advice.makeup_advice.blush && (
                <div style={{ marginBottom: "0.75rem" }}>
                  <h3 style={{ marginBottom: "0.25rem" }}>Blush</h3>
                  <p style={{ margin: "0.25rem 0" }}>
                    {advice.makeup_advice.blush.description}
                  </p>
                  {advice.makeup_advice.blush.recommended_shades && (
                    <p style={{ margin: "0.25rem 0" }}>
                      <strong>Shades: </strong>
                      {advice.makeup_advice.blush.recommended_shades.join(", ")}
                    </p>
                  )}
                  <small style={{ color: "#555" }}>
                    {advice.makeup_advice.blush.how_to_apply}
                  </small>
                </div>
              )}

              {/* Lips */}
              {advice.makeup_advice.lips && (
                <div>
                  <h3 style={{ marginBottom: "0.25rem" }}>Lips</h3>
                  <p style={{ margin: "0.25rem 0" }}>
                    {advice.makeup_advice.lips.description}
                  </p>
                  {advice.makeup_advice.lips.recommended_shades && (
                    <p style={{ margin: "0.25rem 0" }}>
                      <strong>Shades: </strong>
                      {advice.makeup_advice.lips.recommended_shades.join(", ")}
                    </p>
                  )}
                  <small style={{ color: "#555" }}>
                    {advice.makeup_advice.lips.finish_tips}
                  </small>
                </div>
              )}
            </section>
          )}

          {/* Extra tips */}
          {advice.extra_tips && advice.extra_tips.length > 0 && (
            <section
              style={{
                background: "#f6f6f6",
                padding: "1rem 1.25rem",
                borderRadius: "0.75rem",
                boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
              }}
            >
              <h2 style={{ marginBottom: "0.75rem" }}>✨ Extra tips</h2>
              <ul style={{ paddingLeft: "1.2rem", margin: 0 }}>
                {advice.extra_tips.map((tip, i) => (
                  <li key={i} style={{ marginBottom: "0.35rem" }}>
                    {tip}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
