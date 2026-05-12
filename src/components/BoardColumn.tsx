import type { ColumnProps } from "../interfaces";
import { TaskCard } from "./TaskCard";

export function BoardColumn({
    col, tasks, isOver, draggingId,
    onDragStart, onDragEnd, onDragOver, onDragLeave, onDrop,
    onCardClick, onAddTask,
}: ColumnProps) {
    return (
        <div
            onDragOver={onDragOver}
            onDrop={onDrop}
            onDragLeave={onDragLeave}
            className="board-col"
            style={{
                background: isOver ? "#f0f5ff" : "#F5F4F0",
                borderRadius: 14,
                padding: "12px 10px 10px",
                minWidth: 240,
                flex: "1 1 240px",
                maxWidth: 300,
                transition: "background 0.15s",
                border: isOver ? "2px dashed #378ADD" : "2px solid transparent",
                display: "flex", flexDirection: "column",
                minHeight: 200,
            }}
        >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10, paddingLeft: 2 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: col.accent }} />
                    <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.05em", color: "#2C2C2A", textTransform: "uppercase" }}>
                        {col.label}
                    </span>
                    <span style={{
                        fontSize: 11, fontWeight: 600, background: "#e0ded8", color: "#5F5E5A",
                        borderRadius: 20, padding: "1px 7px",
                    }}>{tasks.length}</span>
                </div>
                <button
                    onClick={() => onAddTask(col.id)}
                    title="Add task"
                    onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = col.accent; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = "#888"; }}
                    style={{
                        background: "transparent", border: "none", cursor: "pointer",
                        color: "#888", fontSize: 18, padding: "0 2px", lineHeight: "1",
                        borderRadius: 6, display: "flex", alignItems: "center",
                    }}
                >+</button>
            </div>

            <div style={{ flex: 1, minHeight: 80 }}>
                {tasks.map(task => (
                    <TaskCard
                        key={task.id}
                        task={task}
                        isDragging={draggingId === task.id}
                        onClick={() => onCardClick(task)}
                        onDragStart={e => onDragStart(e, task.id)}
                        onDragEnd={onDragEnd}
                    />
                ))}
                {tasks.length === 0 && (
                    <div style={{ textAlign: "center", color: "#bbb", fontSize: 12, padding: "24px 0", fontStyle: "italic" }}>
                        Drop tasks here
                    </div>
                )}
            </div>
        </div>
    );
}
