import React, { Suspense, lazy } from "react";

const LazyComponent = lazy(() => import("./LazyComponent"));

function Task4_SuspenseExample() {
  return (
    <section style={sectionStyle}>
      <h2>Task 4: React Suspense Example</h2>
      <Suspense fallback={<p>Loading Lazy Component...</p>}>
        <LazyComponent />
      </Suspense>
    </section>
  );
}
export default Task4_SuspenseExample;

const sectionStyle = {
  border: "2px solid #ccc",
  padding: "15px",
  marginBottom: "20px",
  borderRadius: "10px",
  background: "#f9f9f9",
};
