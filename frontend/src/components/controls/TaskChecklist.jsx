export function TaskChecklist({ tasks = [], onToggleTask }) {
  const items = Array.isArray(tasks) ? tasks : [];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {items.map((task) => (
        <label
          key={task.id}
          style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, cursor: "pointer" }}
        >
          <input
            type="checkbox"
            checked={Boolean(task.done)}
            onChange={() => onToggleTask?.(task.id)}
          />
          <span>{task.title}</span>
        </label>
      ))}
    </div>
  );
}