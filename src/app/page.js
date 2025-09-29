import Navbar from "../components/Navbar";
import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      <Navbar />

      <main className="home">
        <h1>WELCOME TO SOJU AI</h1>
        <p>Learn more about SOJU AI &gt;</p>

        {/* Tags */}
        <div className="tags">
          <span>#Web</span>
          <span>#Learn</span>
          <span>#Code</span>
        </div>

        {/* Buttons */}
        <div style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
          <Link href="/chat">
            <button className="btn">Try it now</button>
          </Link>
        </div>
      </main>
    </div>
  );
}