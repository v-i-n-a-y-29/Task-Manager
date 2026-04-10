import { useState } from 'react';

function AddTaskForm({ onAdd, disabled }) {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      setError('Task title cannot be empty');
      return;
    }
    setError('');
    try {
      await onAdd(trimmed);
      setTitle('');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-form">
      <div className="input-row">
        <input
          id="task-input"
          type="text"
          placeholder="Add a new task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={disabled}
          maxLength={200}
          autoComplete="off"
        />
        <button type="submit" disabled={disabled}>
          Add
        </button>
      </div>
      {error && <p className="form-error">{error}</p>}
    </form>
  );
}

export default AddTaskForm;
