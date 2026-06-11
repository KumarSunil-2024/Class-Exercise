import { useState, useEffect, useRef } from "react";

export default function useTimer() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (running) {
      ref.current = setInterval(() => {
        setTime(t => t + 1);
      }, 1000);
    }
    return () => clearInterval(ref.current);
  }, [running]);

  return { time, running, setRunning, setTime };
}