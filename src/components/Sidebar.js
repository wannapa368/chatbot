import Link from "next/link";

export default function Sidebar() {
  return (
    <aside style={{
      width: "240px",
      borderRight: "1px solid #ddd",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between"
    }}>
      <div>
        {/* Logo */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          padding: "16px",
          borderBottom: "1px solid #ddd"
        }}>
          {/* Cat emoji */}
          <span style={{ fontSize: "24px" }}>🐱</span>
          <span><b>SOJU AI</b></span>
        </div>

        {/* Menu */}
        <nav style={{
          padding: "16px",
          display: "flex",
          flexDirection: "column",
          gap: "12px"
        }}>
          <Link href="/">🏠 Home</Link>
          <Link href="/chat/new-chat">➕ New Chat</Link>
          <Link href="/chat/gallery">🖼️ Gallery</Link>
          <Link href="/chat/project">📁 Project</Link>
        </nav>
      </div>

      {/* Bottom */}
      <div style={{ padding: "16px", borderTop: "1px solid #ddd" }}>
        <div style={{ marginBottom: "8px" }}>
          <span style={{ color: "green" }}>●</span> Online
        </div>
        <Link href="#">⚙️ Setting</Link>
      </div>
    </aside>
  );
}
