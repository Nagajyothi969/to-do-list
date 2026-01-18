import { useState } from "react";
import TodoInput from "./ToDoInput.jsx";
import TodoList from "./ToDoList.jsx";
import "./App.css";
import todo from "./todo.jsx"



function App() {
  const [tasks, setTasks] = useState([]);

  const addTask = (task) => {
    if (task.trim() === "") return;
    setTasks([...tasks, { id: Date.now(), text: task }]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };
  const t=todo();
  console.log(t);

  return (
    <div className="container">
      <h1>React To-Do List</h1>
      <TodoInput addTask={addTask} />
      <TodoList tasks={tasks} deleteTask={deleteTask} />
    </div>
  );
}

export default App;
