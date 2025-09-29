"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  // Redirect to chat page immediately since login is no longer required
  useEffect(() => {
    router.push("/chat");
  }, [router]);

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "100vh",
      backgroundColor: "#f5f5f5"
    }}>
      <div style={{
        backgroundColor: "white",
        padding: "2rem",
        borderRadius: "8px",
        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
        width: "100%",
        maxWidth: "400px",
        textAlign: "center"
      }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: "bold" }}>Redirecting...</h1>
        <p style={{ color: "#666", marginTop: "0.5rem" }}>You are being redirected to the chat</p>
      </div>
    </div>
  );
}
