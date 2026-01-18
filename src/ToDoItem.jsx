function TodoItem({ task, deleteTask }) {
  return (
    <li className="todo-item">
      <span>{task.text}</span>
      <button onClick={() => deleteTask(task.id)}>Delete</button>
    </li>
  );
}

export default TodoItem;
