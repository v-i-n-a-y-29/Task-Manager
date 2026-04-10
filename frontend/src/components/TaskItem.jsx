import { useState } from 'react';

function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.title);
  const [editError, setEditError] = useState('');

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    const trimmed = editValue.trim();
    if (!trimmed) {
      setEditError('Title cannot be empty');
      return;
    }
    if (trimmed === task.title) {
      setEditing(false);
      return;
    }
    setEditError('');
    try {
      await onEdit(task._id, trimmed);
      setEditing(false);
    } catch (err) {
      setEditError(err.message);
    }
  };

  const handleEditCancel = () => {
    setEditValue(task.title);
    setEditError('');
    setEditing(false);
  };

  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task._id, !task.completed)}
        id={`task-${task._id}`}
      />

      {editing ? (
        <form onSubmit={handleEditSubmit} className="edit-form">
          <input
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            maxLength={200}
            autoFocus
          />
          {editError && <span className="edit-error">{editError}</span>}
          <div className="edit-actions">
            <button type="submit" className="btn-save">Save</button>
            <button type="button" className="btn-cancel" onClick={handleEditCancel}>Cancel</button>
          </div>
        </form>
      ) : (
        <label htmlFor={`task-${task._id}`} className="task-title">
          {task.title}
        </label>
      )}

      {!editing && (
        <div className="task-actions">
          <button
            className="btn-edit"
            onClick={() => setEditing(true)}
            title="Edit task"
          >
            Edit
          </button>
          <button
            className="btn-delete"
            onClick={() => onDelete(task._id)}
            title="Delete task"
          >
            Delete
          </button>
        </div>
      )}
    </li>
  );
}

export default TaskItem;
