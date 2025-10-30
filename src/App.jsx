import React, { useRef, useState } from 'react';
import './App.css';

function App() {
  const taskNameRef = useRef(null);
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    const newTask = taskNameRef.current.value.trim();
    console.log(taskNameRef);
    if (newTask === '') return;
    setTasks([...tasks, newTask]); 
    taskNameRef.current.value = ''; 
  };

  const complete = (taskToRemove) => {
    setTasks(tasks.filter(task => task !== taskToRemove));
  };

  return (
    <div>
      <div className="App"> 
        <input
          type="text"
          name="taskName"
          id="taskName"
          placeholder="Enter your tasks here"
          ref={taskNameRef}
        />
        <button type="button" onClick={addTask}>Add Task</button>
      </div>

      <div className="list">
        <h2>Your Tasks:</h2>
        <ul>
          {tasks.map((task, index) => (
            <li key={index}>
              {task}{' '}
              <button type="button" onClick={() => complete(task)}>
                Completed
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;

