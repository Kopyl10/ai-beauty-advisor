import BeautyAdvisor from "./components/beautyAdvisor.jsx";

function App() {
  return (
    <div
      style={{ minHeight: "100vh", padding: "2rem", fontFamily: "system-ui" }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "1rem" }}>
        AI Beauty Advisor
      </h1>
      <p style={{ textAlign: "center", marginBottom: "2rem" }}>
        Personalized skincare & makeup recommendations powered by AI 💄
      </p>
      <BeautyAdvisor />
    </div>
  );
}

export default App;
