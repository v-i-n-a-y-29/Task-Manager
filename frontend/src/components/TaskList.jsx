import TaskItem from './TaskItem';

function TaskList({ tasks, loading, error, onToggle, onDelete, onEdit, filter }) {
  if (loading) {
    return <p className="status-msg">Loading tasks...</p>;
  }

  if (error) {
    return <p className="status-msg error">Error: {error}</p>;
  }

  const filtered = tasks.filter((t) => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  if (filtered.length === 0) {
    return (
      <p className="status-msg">
        {filter === 'all'
          ? 'No tasks yet. Add one above.'
          : `No ${filter} tasks.`}
      </p>
    );
  }

  return (
    <ul className="task-list">
      {filtered.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}

export default TaskList;
