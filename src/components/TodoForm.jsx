import Button from "./Button";

/**
 * TodoForm Component
 * * Provides a styled Bootstrap component containing the todo input form.
 * * @param {Object} props - Component properties.
 * @param {string|number} props.formPriority - The current state value for the todo priority.
 * @param {string} props.formNote - The current state value for todo text.
 * @param {Function} props.onPriorityChange - Handler to update formProperty state.
 * @param {Function} props.onNoteChange - Handler to update formNote state.
 * @param {Function} props.addTodo - Trigger function to add todo item to JSON file.
 * @returns {JSX.Element} The rendered input form component.
 */
function TodoForm({
  formPriority,
  formNote,
  onPriorityChange,
  onNoteChange,
  onFormClick,
}) {
  return (
    <div className="card">
      <div className="card-header">Add New Todo</div>
      <div className="card-body">
        <div className="form-group mb-3">
          <label htmlFor="create-todo-text" className="fw-bold mb-1">
            I want to..
          </label>
          <textarea
            data-testid="create-todo-text"
            id="create-todo-text"
            className="form-control"
            rows="4"
            value={formNote}
            onChange={onNoteChange}
            placeholder="Describe your task here..."
          ></textarea>
        </div>

        <div className="form-group mb-3">
          <label htmlFor="create-todo-priority" className="fw-bold mb-1">
            How much of a priority is this?
          </label>
          <select
            id="create-todo-priority"
            data-testid="create-todo-priority"
            className="form-control"
            value={formPriority}
            onChange={onPriorityChange}
          >
            <option value="1">High Priority</option>
            <option value="2">Medium Priority</option>
            <option value="3">Low Priority</option>
          </select>
        </div>
      </div>
      <div className="card-footer p-0 border-top-0">
        <Button
          data-testid="create-todo"
          className="btn-block" // Uses your custom CSS from App.css
          onClick={onFormClick}
        >
          Add
        </Button>
      </div>
    </div>
  );
}

export default TodoForm;
