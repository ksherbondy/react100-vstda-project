import { useState } from "react";
import "./App.css";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

/**
 * The root component of the Very Simple Todo application.
 * * This component orchestrates the high-level logic of the app, including:
 * 1. Maintaining state for the TodoForm component.
 * 2. Rendering the layout using Bootstrap.
 * * @component
 */
function App() {
  // 1. STATE INITIALIZATION
  /**
   * Priority state handler for the TodoForm
   */
  const [formPriority, setFormPriority] = useState(1);
  /**
   * Note state handler for the TodoForm
   */
  const [formNote, setFormNote] = useState("");
  /**
   *
   */
  const [todos, setTodos] = useState([]);
  const [editTodo, setEditTodo] = useState("");

  // 2. EVENT HANDLERS
  /**
   * Updates the 'formPriority' state.
   * @param {ChangeEvent} event - The input change event from TodoForm.
   */
  const handlePriorityChange = (event) => {
    setFormPriority(event.target.value);
  };

  /**
   * Updates the 'formNote' state after running the input through the universal sanitizer.
   * @param {ChangeEvent} event - The input change event from TodoForm.
   */
  const handleNoteChange = (event) => {
    setFormNote(event.target.value);
  };
  // 2a. CRUD HANDLERS
  //CREATE
  // App.jsx

  const handleAddTodo = (event) => {
    // 1. Add this line at the very top
    if (event) event.preventDefault();

    if (!formNote) return;

    setTodos([
      ...todos,
      { text: formNote, priority: String(formPriority), id: Date.now() },
    ]);

    setFormNote("");
    setFormPriority("1");
  };
  //READ todos is passed down as a prop to TodoItem

  //UPDATE
  const handleEditTodo = (id, newText, newPriority) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, text: newText, priority: newPriority } // Update both fields
          : todo,
      ),
    );
  };
  //DELETE
  const handleDeleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <body className="custom-gradient">
      {/* Add your code here */}

      <main className="container-fluid">
        <hgroup className="container-fluid">
          <h1>Very Simple Todo App</h1>
          <p>Track all of the things</p>
          <hr />
        </hgroup>
        <div className="row justify-content-center">
          <div className="col-md-4 mb-4">
            <TodoForm
              className="card"
              formPriority={formPriority}
              onPriorityChange={handlePriorityChange}
              formNote={formNote}
              onNoteChange={handleNoteChange}
              onFormClick={handleAddTodo}
            />
          </div>
          <div className="col-md-8">
            <TodoList
              className="card"
              todos={todos}
              deleteTodo={handleDeleteTodo}
              editTodo={handleEditTodo}
            />
          </div>
        </div>
      </main>
    </body>
  );
}

export default App;
