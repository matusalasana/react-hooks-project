import { useRef, useState } from "react";

function Todo() {
  
  const [task, setTask] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleAdd = () => {
    if (inputRef.current && inputRef.current.value.trim() !== "") 
        setTask([...task,inputRef.current.value]),
        inputRef.current.value = "";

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
            <button onClick={handleAdd}>Add</button>
            </div>
        </div>

        <div className="tasksContainer">
            {task?.map((text) => (
                <div className="task">{text}</div>
            ))}
        </div>

    </div>
  );
}

export default Todo;
