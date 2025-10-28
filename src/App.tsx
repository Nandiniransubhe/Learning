import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const handleDecrement = () => {
    setCount(Math.max(0, count - 1));
  };

  return (
    <>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div>
      <div className="card">
        <button onClick={handleDecrement}>Decrement</button>
      </div>
    </>
  );
}

export default App;
