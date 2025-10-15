

import { useEffect, useState } from "react";

function AutoCounter() {
  const [number, setNumber] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {

    let timer: number | undefined;

    if (running) {
      timer = setInterval(() => {
        setNumber((n) => n + 1);
      }, 100);
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [running]);

  const handleStart = () => setRunning(true);
  const handleStop = () => setRunning(false);
  const handleReset = () => setNumber(0)

  return (
    <div className="container">
      <div>
        <h1 className="titles">useEffect Example</h1>
      </div>
      <div>
        <h1>{number}</h1>
      </div>

      <div className="startStopBtn">
        <button onClick={handleStart}>Start</button>
        <button onClick={handleStop}>Stop</button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </div>
  );
}

export default AutoCounter;
