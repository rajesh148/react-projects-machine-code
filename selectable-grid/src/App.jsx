import { useState } from "react";
import "./App.css";
import SelectableGrid from "./components/SelectableGrid";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <h1 style={{ textAlign: "center" }}>Selectable Grid</h1>
        <SelectableGrid rows={10} columns={10} />
      </div>
    </>
  );
}

export default App;
