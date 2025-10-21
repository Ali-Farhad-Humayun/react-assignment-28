import React from "react";
import Task2_PortalModal from "./Task2_PortalModal";
import Task4_SuspenseExample from "./Task4_SuspenseExample";
import Task5_PerformanceExample from "./Task5_PerformanceExample";

export default function App() {
  return (
    <div style={{ fontFamily: "Arial", padding: "20px" }}>
      <h1>React Miscellaneous Assignment</h1>

      <Task2_PortalModal />
      <Task4_SuspenseExample />
      <Task5_PerformanceExample />
    </div>
  );
}
