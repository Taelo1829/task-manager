import { deadlineBadge, deadlineStyle } from "../helpers";
import type { CardProps } from "../interfaces";
import { TEAM } from "../mockdata";
import { Avatar } from "./AvatarProps";
import { PriorityBadge } from "./PriorityBadge";
import { TagChip } from "./TagChip";

export function TaskCard({ task, isDragging, onClick, onDragStart, onDragEnd }: CardProps) {
    const dStyle = deadlineStyle(task.deadline, task.col === "done");
    const badge = deadlineBadge(task.deadline, task.col === "done");
    const assignedMembers = TEAM.filter(m => task.assignees.includes(m.id));

    return (
        <div
            draggable
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
            onClick={onClick}
            onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 16px rgba(0,0,0,0.09)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = "none"; }}
            style={{
                background: "#fff", borderRadius: 10, border: "0.5px solid #e0ded8",
                padding: "11px 13px", cursor: "grab",
                opacity: isDragging ? 0.45 : 1,
                transition: "box-shadow 0.15s, opacity 0.15s",
                marginBottom: 8, userSelect: "none",
                ...dStyle,
            }}
        >
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 7 }}>
                {task.tags.map(t => <TagChip key={t} tag={t} />)}
            </div>

            <p style={{ fontSize: 13.5, fontWeight: 600, margin: "0 0 4px", color: "#1a1a1a", lineHeight: 1.4 }}>
                {task.title}
            </p>

            {task.desc && (
                <p style={{
                    fontSize: 12, color: "#888", margin: "0 0 8px", lineHeight: 1.5,
                    WebkitLineClamp: 2, display: "-webkit-box",
                    WebkitBoxOrient: "vertical", overflow: "hidden",
                }}>{task.desc}</p>
            )}

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <PriorityBadge priority={task.priority} />
                    {badge && (
                        <span style={{
                            fontSize: 10, padding: "2px 7px", borderRadius: 20,
                            background: badge.bg, color: badge.color, fontWeight: 600,
                        }}>{badge.label}</span>
                    )}
                </div>

                <div style={{ display: "flex", marginLeft: 8 }}>
                    {assignedMembers.slice(0, 3).map((m, i) => (
                        <div key={m.id} style={{ marginLeft: i > 0 ? -8 : 0, zIndex: 3 - i }}>
                            <Avatar member={m} size={22} overlap />
                        </div>
                    ))}
                    {assignedMembers.length > 3 && (
                        <div style={{
                            width: 22, height: 22, borderRadius: "50%", background: "#e0ded8",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: 9, fontWeight: 700, color: "#666",
                            marginLeft: -8, border: "2px solid #fff",
                        }}>+{assignedMembers.length - 3}</div>
                    )}
                </div>
            </div>
        </div>
    );
}