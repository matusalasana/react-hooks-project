import { useRef, useState } from "react";

function Todo() {
  
  const [task, setTask] = useState<null | string>();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    if (inputRef.current !== null) 
       return ( 
            setTask(inputRef.current.value),
            inputRef.current?.value==null)
  };

  return (
    <div className="container">

        <div>
            <h1 className='titles'>useRef Example</h1>
        </div>

        <div className="inputField">
            <div>
                <input placeholder="type here" ref={inputRef} type="text" />
            </div>
            <div>
            <button onClick={handleClick}>Add</button>
            </div>
        </div>

        <div className="taskContainer">
            <p>{task}</p>
        </div>

    </div>
  );
}

export default Todo;
