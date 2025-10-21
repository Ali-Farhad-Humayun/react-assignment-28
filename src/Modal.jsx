import ReactDOM from "react-dom";

function Modal({ children, onClose }) {
  const modalRoot = document.getElementById("modal-root");

  if (!modalRoot) {
    console.error("No element with id 'modal-root' found in index.html!");
    return null;
  }

  return ReactDOM.createPortal(
    <div style={overlayStyle}>
      <div style={modalStyle}>
        {children}
        <div style={{ textAlign: "right" }}>
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    </div>,
    modalRoot
  );
}
export default Modal;

const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const modalStyle = {
  background: "#fff",
  padding: "20px",
  borderRadius: "10px",
  minWidth: "300px",
};
