import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

export default function Home() {
  const [session, setSession] = useState("");
  const [question, setQuestion] = useState("");
  const [input, setInput] = useState("");

  useEffect(() => {
    socket.on("sessionCreated", (id) => setSession(id));
    socket.on("receiveQuestion", (q) => setQuestion(q));
  }, []);

  const createSession = () => {
    socket.emit("createSession");
  };

  const sendQuestion = () => {
    socket.emit("sendQuestion", { sessionId: session, question: input });
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Interactive Quiz</h1>

      <button onClick={createSession}>Create Session</button>
      <p>Session ID: {session}</p>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter Question"
      />

      <button onClick={sendQuestion}>Send Question</button>

      <h3>Live Question: {question}</h3>
    </div>
  );
}
