import React, { useState } from "react";

export function ControlledComponent() {
  const [count, setCount] = useState(0);
  const updateCountMinus = () => {
    console.log("Controlled Component");
  };
  return (
    <div className="App">
      <h1>Controlled Component </h1>
      <input value={count} onChange={(e) => setCount(e.target.value)} />
      <h1>{count}</h1>
      <button onClick={() => updateCountMinus()}>Update Count +</button>
    </div>
  );
}
