import TodoItem from "./TodoItem";

function TodoList({ todos, editTodo, deleteTodo }) {
  return (
    <div className="card">
      <div className="card-header">View Todos</div>
      <ul className="list-group list-group-flush">
        {todos.length === 0 ? (
          <li className="list-group-item text-muted py-4 text-left bg-light-blue gradient">
            <p>
              <b>Welcome to Very Simple Todo App!</b>
            </p>{" "}
            Get started now by adding a new todo on the left.
          </li>
        ) : (
          todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              deleteTodo={deleteTodo}
              editTodo={editTodo}
            />
          ))
        )}
      </ul>
    </div>
  );
}

export default TodoList;
