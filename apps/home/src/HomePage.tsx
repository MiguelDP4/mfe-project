import React from "react";

export default function HomePage() {
  const [count, setCount] = React.useState(0);

  return (
    <div style={{ padding: 24, fontFamily: "system-ui, sans-serif" }}>
      <h1>Remote Home</h1>
      <p>Renderizado desde el remote.</p>
      <button onClick={() => setCount((c) => c + 1)}>Count: {count}</button>
    </div>
  );
}
