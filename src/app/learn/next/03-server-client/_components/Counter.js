"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  return <div className="counter-demo"><strong>{count}</strong><button onClick={() => setCount((value) => value + 1)}>클라이언트에서 +1</button></div>;
}

