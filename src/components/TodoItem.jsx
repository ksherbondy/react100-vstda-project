import { useState } from "react";
import Button from "./Button";

function TodoItem({ todo, editTodo, deleteTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [tempText, setTempText] = useState(todo.text);
  const [tempPriority, setTempPriority] = useState(todo.priority);

  const priorityClasses = {
    1: "priority-high list-group-item-danger",
    2: "priority-medium list-group-item-warning",
    3: "priority-low list-group-item-success",
  };

  const itemStyle = { opacity: isCompleted ? 0.5 : 1 };

  const handleSave = () => {
    editTodo(todo.id, tempText, tempPriority);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <li
        className={`list-group-item ${priorityClasses[String(todo.priority)]}`}
        data-testid="todo-item"
      >
        <label className="fw-bold">Description</label>
        <textarea
          className="form-control mb-2"
          data-testid="update-todo-text"
          value={tempText}
          onChange={(e) => setTempText(e.target.value)}
        />
        <label className="fw-bold">Priority</label>
        <select
          className="form-control mb-3"
          data-testid="update-todo-priority"
          value={tempPriority}
          onChange={(e) => setTempPriority(e.target.value)}
        >
          <option value="1">High Priority</option>
          <option value="2">Medium Priority</option>
          <option value="3">Low Priority</option>
        </select>
        <div className="text-end">
          <Button
            data-testid="update-todo"
            className="btn btn-success"
            onClick={handleSave}
          >
            Save
          </Button>
        </div>
      </li>
    );
  }

  return (
    <li
      className={`list-group-item ${priorityClasses[String(todo.priority)]}`}
      style={itemStyle}
      data-testid="todo-item"
    >
      <div className="d-flex justify-content-between align-items-center w-100">
        <div className="d-flex align-items-center">
          <input
            type="checkbox"
            className="me-3"
            checked={isCompleted}
            onChange={() => setIsCompleted(!isCompleted)}
          />
          <span
            style={{ textDecoration: isCompleted ? "line-through" : "none" }}
          >
            {todo.text}
          </span>
        </div>
        <div className="d-flex">
          <Button
            data-testid="edit-todo"
            className="btn btn-link p-1 me-2"
            onClick={() => setIsEditing(true)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              fill="#5c78cc"
              className="bi bi-pencil-square"
              viewBox="0 0 16 16"
            >
              <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z" />
              <path
                fillRule="evenodd"
                d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5z"
              />
            </svg>
          </Button>
          <Button
            data-testid="delete-todo"
            className="btn btn-link p-1 text-danger"
            onClick={() => deleteTodo(todo.id)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              fill="currentColor"
              className="bi bi-trash"
              viewBox="0 0 16 16"
            >
              <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z" />
              <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z" />
            </svg>
          </Button>
        </div>
      </div>
    </li>
  );
}

export default TodoItem;
