import React, { useState } from "react";
import Model from "/Model";

function ReactPortal() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div>
      <h1>React Portal Example</h1>

      <button onClick={() => setShowModal(true)}>Open Modal</button>

      {showModal && <Model onClose={() => setShowModal(false)} />}
    </div>
  );
}

export default ReactPortal;
