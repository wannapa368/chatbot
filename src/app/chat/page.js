import Sidebar from "../../components/Sidebar";
import ChatBox from "../../components/ChatBox";

export default function ChatPage() {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar />
      <ChatBox />
    </div>
  );
}