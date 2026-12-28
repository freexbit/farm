import { cardStyle } from "../components/layout/styles";

export function WorkLogsPage({ tasks = [], onToggleTask }) {
  const list = Array.isArray(tasks) ? tasks : [];

  return (
    <section style={cardStyle}>
      <h2 style={{ margin: "0 0 12px", fontSize: 17, fontWeight: 700, textAlign: "center" }}>
        오늘의 영농 작업 체크리스트
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {list.map((task) => (
          <label
            key={task.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontSize: 13.5,
              color: "#334155",
              cursor: "pointer",
            }}
          >
            <input
              type="checkbox"
              checked={Boolean(task.done)}
              onChange={() => onToggleTask?.(task.id)}
            />
            <span>{task.title ?? task.text ?? "-"}</span>
          </label>
        ))}
      </div>
    </section>
  );
}