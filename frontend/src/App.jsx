import { useState, useEffect } from 'react';
import AddTaskForm from './components/AddTaskForm';
import TaskList from './components/TaskList';
import { fetchTasks, createTask, toggleTask, deleteTask, editTask } from './api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (title) => {
    try {
      const newTask = await createTask(title);
      setTasks((prev) => [newTask, ...prev]);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleToggle = async (id, completed) => {
    try {
      const updated = await toggleTask(id, completed);
      setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = async (id, title) => {
    try {
      const updated = await editTask(id, title);
      setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
    } catch (err) {
      setError(err.message);
    }
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;

  return (
    <div className="container">
      <header className="app-header">
        <h1>Task Manager</h1>
        {!loading && (
          <p className="task-summary">
            {completedCount} of {totalCount} task{totalCount !== 1 ? 's' : ''} completed
          </p>
        )}
      </header>

      <AddTaskForm onAdd={handleAdd} disabled={loading} />

      {error && (
        <div className="global-error">
          {error}{' '}
          <button onClick={() => setError('')}>×</button>
        </div>
      )}

      <div className="filter-bar">
        {['all', 'active', 'completed'].map((f) => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <TaskList
        tasks={tasks}
        loading={loading}
        error={error && !tasks.length ? error : ''}
        onToggle={handleToggle}
        onDelete={handleDelete}
        onEdit={handleEdit}
        filter={filter}
      />
    </div>
  );
}

export default App;
