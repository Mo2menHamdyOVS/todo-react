import { useEffect, useRef, useState } from "react";
import { HOME_PATH, navigate } from "../route";

function Admin(props) {
  const { tasks } = props;
  const [selected, setSelected] = useState([]);
  const [confirmingClear, setConfirmingClear] = useState(false);
  const headingRef = useRef(null);
  const confirmRef = useRef(null);
  const clearButtonRef = useRef(null);

  // Drop selections for tasks that no longer exist.
  const selectedIds = selected.filter((id) => tasks.some((t) => t.id === id));
  const completedCount = tasks.filter((task) => task.completed).length;
  const allSelected = tasks.length > 0 && selectedIds.length === tasks.length;

  useEffect(() => {
    headingRef.current.focus();
  }, []);

  useEffect(() => {
    if (confirmingClear) {
      confirmRef.current.focus();
    }
  }, [confirmingClear]);

  function toggleSelected(id) {
    setSelected(
      selectedIds.includes(id)
        ? selectedIds.filter((s) => s !== id)
        : [...selectedIds, id],
    );
  }

  function toggleAll() {
    setSelected(allSelected ? [] : tasks.map((task) => task.id));
  }

  function completeSelected() {
    props.completeTasks(selectedIds);
    setSelected([]);
  }

  function deleteSelected() {
    props.deleteTasks(selectedIds);
    setSelected([]);
    headingRef.current.focus();
  }

  function clearAll() {
    props.clearTasks();
    setSelected([]);
    setConfirmingClear(false);
    headingRef.current.focus();
  }

  function cancelClear() {
    setConfirmingClear(false);
    // Wait for the button to re-render before focusing it.
    requestAnimationFrame(() => clearButtonRef.current?.focus());
  }

  return (
    <div className="todoapp stack-large">
      <h1>TodoMatic admin</h1>
      <p>
        <a href={HOME_PATH} onClick={(event) => navigate(event, HOME_PATH)}>
          Back to todo list
        </a>
      </p>
      <h2 id="admin-heading" tabIndex="-1" ref={headingRef}>
        Task overview
      </h2>
      <dl className="admin-counts" aria-labelledby="admin-heading">
        <div>
          <dt>Total</dt>
          <dd>{tasks.length}</dd>
        </div>
        <div>
          <dt>Active</dt>
          <dd>{tasks.length - completedCount}</dd>
        </div>
        <div>
          <dt>Completed</dt>
          <dd>{completedCount}</dd>
        </div>
      </dl>

      <fieldset className="stack-small">
        <legend>Bulk actions</legend>
        <div className="c-cb">
          <input
            id="admin-select-all"
            type="checkbox"
            checked={allSelected}
            disabled={tasks.length === 0}
            onChange={toggleAll}
          />
          <label className="todo-label" htmlFor="admin-select-all">
            Select all tasks
          </label>
        </div>
        <ul className="todo-list stack-small" role="list">
          {tasks.map((task) => (
            <li className="todo" key={task.id}>
              <div className="c-cb">
                <input
                  id={`admin-${task.id}`}
                  type="checkbox"
                  checked={selectedIds.includes(task.id)}
                  onChange={() => toggleSelected(task.id)}
                />
                <label className="todo-label" htmlFor={`admin-${task.id}`}>
                  {task.name} ({task.completed ? "completed" : "active"})
                </label>
              </div>
            </li>
          ))}
        </ul>
        <p aria-live="polite">{selectedIds.length} selected</p>
        <div className="btn-group">
          <button
            type="button"
            className="btn"
            disabled={selectedIds.length === 0}
            onClick={completeSelected}>
            Complete selected
          </button>
          <button
            type="button"
            className="btn btn__danger"
            disabled={selectedIds.length === 0}
            onClick={deleteSelected}>
            Delete selected
          </button>
        </div>
      </fieldset>

      {confirmingClear ? (
        <div role="alertdialog" aria-labelledby="clear-confirm-text">
          <p id="clear-confirm-text">
            Delete all {tasks.length} tasks? This cannot be undone.
          </p>
          <div className="btn-group">
            <button type="button" className="btn" onClick={cancelClear}>
              Cancel
            </button>
            <button
              type="button"
              className="btn btn__danger"
              ref={confirmRef}
              onClick={clearAll}>
              Yes, clear all tasks
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          className="btn btn__danger"
          ref={clearButtonRef}
          disabled={tasks.length === 0}
          onClick={() => setConfirmingClear(true)}>
          Clear all tasks
        </button>
      )}
    </div>
  );
}

export default Admin;
