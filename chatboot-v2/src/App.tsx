import { useState } from "react";
import Home from "./components/Home";
import Chat from "./components/Chat";

export default function App() {
  const [screen, setScreen] = useState<"home" | "chat">("home");
  const [username, setUsername] = useState("");

  function handleEnter(name: string) {
    setUsername(name);
    setScreen("chat");
  }

  function reset() {
    setUsername("");
    setScreen("home");
  }

  return (
    <>
      {screen === "home" && <Home onEnter={handleEnter} />}
      {screen === "chat" && <Chat username={username} onReset={reset} />}
    </>
  );
}
