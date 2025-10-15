import { useRef, useState } from "react";

function Counter() {
  
  const [number, setNumber] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleCount = () => {
    const value = inputRef.current?.value || "0";  // if empty, use "0"
    const num = parseInt(value);                  // convert to number
    setNumber(number + num);
  };

  return (
    <div className="container">
      <div>
        <h1 className='titles'>useState Example</h1>
      </div>
      <div>
        <h1>{number}</h1>
      </div>

      <div className="inputField">
        <div>
          <input placeholder="Increase by" ref={inputRef} type="number" />
        </div>
        <div>
          <button onClick={handleCount}>Count</button>
        </div>
      </div>
    </div>
  );
}

export default Counter;
