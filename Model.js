import React from "react";
import { createPortal } from "react-dom";

function Model({ onClose }) {
  return createPortal(
    <div className="modal-overlay">
      <div className="modal">
        <h2>Hello from Modal</h2>

        <p>This modal is rendered using React Portal.</p>

        <button onClick={onClose}>Close</button>
      </div>
    </div>,

    document.getElementById("modal-root")
  );
}

export default Model;
