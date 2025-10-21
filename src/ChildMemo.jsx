import React, { memo } from "react";

const ChildMemo = memo(({ count }) => {
  console.log("Child component rendered");
  return <h3>Child Count (Memoized): {count}</h3>;
});

export default ChildMemo;
