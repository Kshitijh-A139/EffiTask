import Taskform from "./Components/Taskform";
import TaskList from "./Components/TaskList";
import ProgressTacker from "./Components/ProgressTracker";
import { useEffect, useState } from "react";

export default function App() {
  const [tasks, setTasks] = useState([]);
    
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  });

  const addTask = (task) => {
    setTasks([...tasks,task]);
  }

  

  return (
    <div>
      <h1>EffiTask</h1>
      <p>Our friendly manager</p>
      <Taskform addTask = {addTask}/>
      <TaskList />
      <ProgressTacker />
      <button>Clear all tasks</button>
    </div>
  )
}
