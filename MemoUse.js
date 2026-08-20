import React, { useMemo, useState } from "react";

function MemoUse() {
  const [number, setNumber] = useState(5);
  const [count, setCount] = useState(0);

  const factorial = useMemo(() => {
    console.log("Calculating factorial...");

    let result = 1;

    for (let i = 1; i <= number; i++) {
      result *= i;
    }

    return result;
  }, [number]);

  return (
    <div>
      <h2>Factorial: {factorial}</h2>

      <button onClick={() => setNumber(number + 1)}>Increase Number</button>

      <button onClick={() => setCount(count + 1)}>Count: {count}</button>

      <button
        onClick={() => {
          console.log("Memo Button");
        }}
      >
        Click Error
      </button>
    </div>
  );
}

export default MemoUse;
