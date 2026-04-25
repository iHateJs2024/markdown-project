import { useState } from "react";
import { Editor } from "./components/Editor";
import { Previewer } from "./components/Previewer";
import "./App.css";

function App() {
  const [markDown, setMarkDown] = useState<string>("");

  return (
    <div className="app">
      <Editor setMarkDown={setMarkDown} />
      <Previewer markDown={markDown} />
    </div>
  );
}

export default App;
