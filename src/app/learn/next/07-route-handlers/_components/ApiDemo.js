"use client";

import { useState } from "react";

export default function ApiDemo() {
  const [result, setResult] = useState("버튼을 눌러 API를 호출하세요.");
  const [loading, setLoading] = useState(false);
  async function callApi(method) {
    setLoading(true);
    const options = method === "POST" ? { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title: "Route Handler 연습" }) } : {};
    try {
      const response = await fetch("/api/practice/posts", options);
      setResult(JSON.stringify(await response.json(), null, 2));
    } finally {
      setLoading(false);
    }
  }
  return <div className="stack"><div className="button-row"><button disabled={loading} onClick={() => callApi("GET")}>GET 목록 조회</button><button disabled={loading} onClick={() => callApi("POST")}>POST 등록</button></div><pre className="api-output">{loading ? "요청 중..." : result}</pre></div>;
}

