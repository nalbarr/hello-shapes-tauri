import { useState } from "react";
import { invoke } from "@tauri-apps/api/tauri";
import "./App.css";

function App() {
  const [shapeMsg, setShapeMsg] = useState("");
  const [name, setName] = useState("");

  async function sendShapeName() {
    // Learn more about Tauri commands at https://v1.tauri.app/v1/guides/features/command
    setShapeMsg(await invoke("sendShapeName", { name }));
  }

  return (
    <main className="container">
      <h1>Hello Shapes for Tauri + React</h1>

      <form
        className="row"
        onSubmit={(e) => {
          e.preventDefault();
          sendShapeName();
        }}
      >
        <input
          id="shape-name-input"
          onChange={(e) => setName(e.currentTarget.value)}
          placeholder="Enter a shape name..."
        />
        <button type="submit">Submit Shape</button>
      </form>
      <p>{shapeMsg}</p>
    </main>
  );
}

export default App;
