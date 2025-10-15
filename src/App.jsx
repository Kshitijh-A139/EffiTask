import Taskform from "./Components/Taskform";
import TaskList from "./Components/TaskList";
import ProgressTacker from "./Components/ProgressTracker";


function App() {
  return (
    <div>
      <h1>EffiTask</h1>
      <p>Our friendly manager</p>
      <Taskform />
      <TaskList />
      <ProgressTacker />
      <button>Clear all tasks</button>
    </div>
  )
}

export default App;