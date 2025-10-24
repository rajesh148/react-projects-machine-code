import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import AutoSelectGrid from "./components/AutoSelectGrid";

const config = [
  [1, 1, 1],
  [1, 0, 1],
  [1, 1, 1],
];

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="wrapper">
      <AutoSelectGrid config={config} />
    </div>
  );
}

export default App;
