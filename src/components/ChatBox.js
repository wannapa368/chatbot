export default function ChatBox() {
  return (
    <div style={{
      flex: 1,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center"
    }}>
      {/* Center logo + text */}
      <div style={{ textAlign: "center" }}>
        <div style={{
          width: "64px",
          height: "64px",
          margin: "0 auto 16px auto",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          borderRadius: "50%",
          background: "black",
          color: "white",
          fontSize: "24px"
        }}>
          🐱
        </div>
        <h2>Hi.......</h2>
      </div>

      {/* Input box */}
      <div style={{
        marginTop: "40px",
        width: "100%",
        maxWidth: "600px",
        display: "flex",
        alignItems: "center",
        border: "1px solid #ddd",
        borderRadius: "9999px",
        padding: "8px 12px"
      }}>
        <input
          type="text"
          placeholder="How can I help you?"
          style={{
            flex: 1,
            border: "none",
            outline: "none",
            fontSize: "14px"
          }}
        />
        <button>📎</button>
        <button>🎤</button>
        <button>➤</button>
      </div>
    </div>
  );
}
