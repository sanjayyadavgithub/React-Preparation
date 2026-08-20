import React, { useState, useRef } from "react";

export function UnControlledComponent() {
  const inputRef = useRef();
  const handleSubmit = () => {
    alert(inputRef.current.value);
  };

  return (
    <div>
      <h1>Uncontrolled Component </h1>
      <input ref={inputRef} />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}
