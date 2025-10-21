import React, { useState } from "react";
import Modal from "./Modal";

function Task2_PortalModal() {
  const [open, setOpen] = useState(false);

  return (
    <section style={sectionStyle}>
      <h2>Task 2: Modal using React Portal</h2>
      <button onClick={() => setOpen(true)}>Open Modal</button>

      {open && (
        <Modal onClose={() => setOpen(false)}>
          <h3>Hello from Portal Modal!</h3>
          <p>This modal uses React Portal and works independently.</p>
        </Modal>
      )}
    </section>
  );
}
export default Task2_PortalModal;

const sectionStyle = {
  border: "2px solid #ccc",
  padding: "15px",
  marginBottom: "20px",
  borderRadius: "10px",
  background: "#f9f9f9",
};