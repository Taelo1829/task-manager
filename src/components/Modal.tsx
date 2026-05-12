import { useState, } from "react";
import type { MouseEvent } from "react"
import type { ModalProps, Task } from "../interfaces";
import type { ColId, Priority, TagName } from "../types";
import { btnStyle, inputStyle, labelStyle } from "../styles";
import { COLUMNS, PRIORITIES, TAG_COLORS, TAGS, TEAM } from "../mockdata";
import { Avatar } from "./AvatarProps";
import { newId } from "../helpers";

function Modal({ task, onClose, onSave, onDelete }: ModalProps) {
    const [form, setForm] = useState<Task>({ ...task });
    const isNew = !task.id;

    const set = <K extends keyof Task>(k: K, v: Task[K]) =>
        setForm(f => ({ ...f, [k]: v }));

    const toggleAssignee = (id: string) =>
        set("assignees", form.assignees.includes(id)
            ? form.assignees.filter(x => x !== id)
            : [...form.assignees, id]);

    const toggleTag = (tag: TagName) =>
        set("tags", form.tags.includes(tag)
            ? form.tags.filter(x => x !== tag)
            : [...form.tags, tag]);

    const handleOverlayClick = (e: MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget) onClose();
    };

    return (
        <div
            onClick={handleOverlayClick}
            style={{
                position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)",
                zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center",
                padding: 16,
            }}
        >
            <div style={{
                background: "#fff", borderRadius: 16, padding: "28px 28px 24px",
                width: "100%", maxWidth: 520, maxHeight: "90vh", overflowY: "auto",
                boxShadow: "0 20px 60px rgba(0,0,0,0.18)",
            }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                    <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "#1a1a1a" }}>
                        {isNew ? "New task" : "Edit task"}
                    </h2>
                    <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, color: "#999" }}>×</button>
                </div>

                <label style={labelStyle}>Title *</label>
                <input
                    value={form.title}
                    onChange={e => set("title", e.target.value)}
                    placeholder="Task title"
                    style={inputStyle}
                />

                <label style={labelStyle}>Description</label>
                <textarea
                    value={form.desc}
                    onChange={e => set("desc", e.target.value)}
                    placeholder="Add details…"
                    rows={3}
                    style={{ ...inputStyle, resize: "vertical" }}
                />

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
                    <div>
                        <label style={labelStyle}>Column</label>
                        <select value={form.col} onChange={e => set("col", e.target.value as ColId)} style={inputStyle}>
                            {COLUMNS.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                        </select>
                    </div>
                    <div>
                        <label style={labelStyle}>Priority</label>
                        <select value={form.priority} onChange={e => set("priority", e.target.value as Priority)} style={inputStyle}>
                            {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
                        </select>
                    </div>
                </div>

                <label style={labelStyle}>Deadline</label>
                <input
                    type="date"
                    value={form.deadline}
                    onChange={e => set("deadline", e.target.value)}
                    style={{ ...inputStyle, width: "calc(50% - 6px)" }}
                />

                <label style={{ ...labelStyle, marginTop: 14 }}>Assignees</label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 14 }}>
                    {TEAM.map(m => {
                        const sel = form.assignees.includes(m.id);
                        return (
                            <button
                                key={m.id}
                                onClick={() => toggleAssignee(m.id)}
                                style={{
                                    display: "flex", alignItems: "center", gap: 6,
                                    padding: "5px 10px 5px 6px", borderRadius: 20,
                                    border: sel ? `2px solid ${m.color}` : "1.5px solid #ddd",
                                    background: sel ? m.color + "18" : "#fff",
                                    cursor: "pointer", fontSize: 12,
                                    fontWeight: sel ? 600 : 400,
                                    color: sel ? m.color : "#555",
                                    transition: "all 0.1s",
                                }}
                            >
                                <Avatar member={m} size={20} />
                                {m.name}
                            </button>
                        );
                    })}
                </div>

                <label style={labelStyle}>Tags</label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 20 }}>
                    {TAGS.map(t => {
                        const sel = form.tags.includes(t);
                        const c = TAG_COLORS[t];
                        return (
                            <button
                                key={t}
                                onClick={() => toggleTag(t)}
                                style={{
                                    padding: "3px 12px", borderRadius: 20,
                                    border: `1.5px solid ${sel ? c : "#ddd"}`,
                                    background: sel ? c + "22" : "#fff",
                                    color: sel ? c : "#888",
                                    cursor: "pointer", fontSize: 12,
                                    fontWeight: sel ? 600 : 400,
                                    transition: "all 0.1s",
                                }}
                            >{t}</button>
                        );
                    })}
                </div>

                <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                    {!isNew && (
                        <button
                            onClick={() => onDelete(task.id)}
                            style={{ ...btnStyle, background: "#FCEBEB", color: "#A32D2D", border: "1px solid #F09595" }}
                        >Delete</button>
                    )}
                    <button
                        onClick={onClose}
                        style={{ ...btnStyle, background: "#F5F4F0", color: "#555", border: "1px solid #ddd" }}
                    >Cancel</button>
                    <button
                        onClick={() => {
                            if (!form.title.trim()) return;
                            onSave({ ...form, id: form.id || newId(), created: form.created || Date.now() });
                        }}
                        style={{ ...btnStyle, background: "#1a1a1a", color: "#fff", border: "none" }}
                    >{isNew ? "Create" : "Save"}</button>
                </div>
            </div>
        </div>
    );
}

export default Modal