import { useEffect, useState } from "react";

export default function useRequest(load) {
  const [result, setResult] = useState({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    load().then(
      data => { if (active) setResult({ status: "ready", data }); },
      () => { if (active) setResult({ status: "error" }); }
    );
    return () => { active = false; };
  }, [load, attempt]);

  function retry() {
    setResult({ status: "loading" });
    setAttempt(value => value + 1);
  }
  return { ...result, retry };
}
