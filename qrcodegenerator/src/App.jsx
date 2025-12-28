import { useState } from "react";

export default function App() {
  const [text, setText] = useState("");

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>QR Code Generator</h2>

        <input
          style={styles.input}
          type="text"
          placeholder="Enter text or URL"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        {text && (
          <img
            src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(
              text
            )}`}
            alt="QR Code"
          />
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#eef2ff"
  },
  card: {
    background: "white",
    padding: 20,
    borderRadius: 12,
    textAlign: "center"
  },
  input: {
    width: "100%",
    padding: 10,
    marginBottom: 15,
    fontSize: 16
  }
};
