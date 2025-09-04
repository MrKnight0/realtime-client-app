import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io(import.meta.env.VITE_BACKEND_URL); // Conexion con backend local

export default function App() {
  const [username, setUsername] = useState("");
  const [text, setText] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    // Recibir historial al conectar
    socket.on("messageHistory", (history) => {
      setMessages(history);
    });

    // Recibir nuevos mensajes
    socket.on("receiveMessage", (message) => {
      setMessages((prev) => [...prev, message]);
    });

    return () => {
      socket.off("messageHistory");
      socket.off("receiveMessage");
    };
  }, []);

  const sendMessage = () => {
    if (username && text) {
      socket.emit("sendMessage", { username, text });
      setText("");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
      <div className="w-full max-w-lg bg-gray-800 rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl font-bold mb-4 text-center">💬 Chat en Tiempo Real</h1>

        <div className="mb-3">
          <input
            type="text"
            placeholder="Tu nombre..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none"
          />
        </div>

        <div className="h-64 overflow-y-auto bg-gray-700 p-3 rounded-lg mb-3">
          {messages.map((msg, i) => (
            <div key={i} className="mb-2">
              <span className="font-bold text-green-400">{msg.username}:</span>{" "}
              <span>{msg.text}</span>
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Escribe un mensaje..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="flex-1 p-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none"
          />
          <button
            onClick={sendMessage}
            className="px-4 py-2 bg-green-500 hover:bg-green-600 rounded-lg text-white"
          >
            Enviar
          </button>
        </div>
      </div>
    </div>
  );
}
