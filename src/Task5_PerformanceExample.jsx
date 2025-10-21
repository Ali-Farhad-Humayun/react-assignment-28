import React, { useState } from "react";
import ChildMemo from "./ChildMemo";

 function Task5_PerformanceExample() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  return (
    <section style={sectionStyle}>
      <h2>Task 5: React.memo() Optimization Example</h2>
      <ChildMemo count={count} />
      <button onClick={() => setCount(count + 1)}>Increase Count</button>
      <br />
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something..."
      />
    </section>
  );
}

export default Task5_PerformanceExample;

const sectionStyle = {
  border: "2px solid #ccc",
  padding: "15px",
  marginBottom: "20px",
  borderRadius: "10px",
  background: "#f9f9f9",
};
