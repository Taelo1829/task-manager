import { useState, useCallback } from "react";
import type { DragEvent, } from "react"
import type { ColId, Priority } from "./types";
import type { ModalState, Task } from "./interfaces";
import { COLUMNS, INITIAL_TASKS, PRIORITIES, TEAM } from "./mockdata";
import { Avatar } from "./components/AvatarProps";
import { BoardColumn } from "./components/BoardColumn";
import Modal from "./components/Modal";
import { daysUntil } from "./helpers";

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [overCol, setOverCol] = useState<ColId | null>(null);
  const [modal, setModal] = useState<ModalState | null>(null);
  const [search, setSearch] = useState("");
  const [filterPriority, setFilterPriority] = useState<Priority | "all">("all");
  const [filterAssignee, setFilterAssignee] = useState<string>("all");

  const handleDragStart = useCallback((e: DragEvent<HTMLDivElement>, id: string) => {
    setDraggingId(id);
    e.dataTransfer.effectAllowed = "move";
  }, []);

  const handleDragEnd = useCallback(() => {
    setDraggingId(null);
    setOverCol(null);
  }, []);

  const handleDragOver = useCallback((e: DragEvent<HTMLDivElement>, colId: ColId) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setOverCol(colId);
  }, []);

  const handleDrop = useCallback((e: DragEvent<HTMLDivElement>, colId: ColId) => {
    e.preventDefault();
    if (!draggingId) return;
    setTasks(prev => prev.map(t => t.id === draggingId ? { ...t, col: colId } : t));
    setDraggingId(null);
    setOverCol(null);
  }, [draggingId]);

  const openNew = (colId: ColId) => setModal({
    task: { id: "", title: "", desc: "", col: colId, priority: "medium", assignees: [], deadline: "", tags: [], created: Date.now() },
  });

  const handleSave = (updated: Task) => {
    setTasks(prev => {
      const exists = prev.some(t => t.id === updated.id);
      return exists ? prev.map(t => t.id === updated.id ? updated : t) : [...prev, updated];
    });
    setModal(null);
  };

  const handleDelete = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
    setModal(null);
  };

  const filtered = tasks.filter(t => {
    if (search && !t.title.toLowerCase().includes(search.toLowerCase()) && !t.desc.toLowerCase().includes(search.toLowerCase())) return false;
    if (filterPriority !== "all" && t.priority !== filterPriority) return false;
    if (filterAssignee !== "all" && !t.assignees.includes(filterAssignee)) return false;
    return true;
  });

  const totalOverdue = tasks.filter(t => {
    const d = daysUntil(t.deadline);
    return d !== null && d < 0 && t.col !== "done";
  }).length;

  return (
    <div id="main-content">
      <header>
        <div className="app-name-container" >
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#fff", letterSpacing: "-0.01em" }}>Task Manager</div>
            <div style={{ fontSize: 11, color: "#888", marginTop: -2 }}>Sprint 4 · Q2 2025</div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {totalOverdue > 0 && (
            <div style={{ background: "#FCEBEB", color: "#A32D2D", fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 20, border: "1px solid #F09595" }}>
              {totalOverdue} overdue
            </div>
          )}
          <div style={{ display: "flex" }}>
            {TEAM.map((m, i) => (
              <div key={m.id} style={{ marginLeft: i > 0 ? -6 : 0 }}>
                <Avatar member={m} size={28} overlap />
              </div>
            ))}
          </div>
          <button
            onClick={() => openNew("backlog")}
            style={{ background: "#5DCAA5", color: "#fff", border: "none", borderRadius: 8, padding: "7px 14px", fontSize: 12, fontWeight: 700, cursor: "pointer", letterSpacing: "0.02em" }}
          >+ New Task</button>
        </div>
      </header>

      <div
        className="filter-row"
        style={{ padding: "12px 20px", borderBottom: "1px solid #eee", display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center", background: "#fff" }}
      >
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="🔍  Search tasks…"
          style={{ padding: "7px 12px", border: "1px solid #ddd", borderRadius: 8, fontSize: 13, outline: "none", width: 200, background: "#fafafa" }}
        />
        <select
          value={filterPriority}
          onChange={e => setFilterPriority(e.target.value as Priority | "all")}
          style={{ padding: "7px 10px", border: "1px solid #ddd", borderRadius: 8, fontSize: 12, background: "#fafafa", color: "#555" }}
        >
          <option value="all">All priorities</option>
          {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
        </select>
        <select
          value={filterAssignee}
          onChange={e => setFilterAssignee(e.target.value)}
          style={{ padding: "7px 10px", border: "1px solid #ddd", borderRadius: 8, fontSize: 12, background: "#fafafa", color: "#555" }}
        >
          <option value="all">All assignees</option>
          {TEAM.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
        </select>
        {(search || filterPriority !== "all" || filterAssignee !== "all") && (
          <button
            onClick={() => { setSearch(""); setFilterPriority("all"); setFilterAssignee("all"); }}
            style={{ fontSize: 12, color: "#999", background: "none", border: "none", cursor: "pointer", textDecoration: "underline" }}
          >Clear filters</button>
        )}
        <div style={{ marginLeft: "auto", fontSize: 12, color: "#aaa" }}>
          {filtered.length} / {tasks.length} tasks
        </div>
      </div>

      <div style={{ overflowX: "auto", padding: "20px" }}>
        <div className="board-wrap" style={{ display: "flex", gap: 12, minWidth: "fit-content", alignItems: "flex-start" }}>
          {COLUMNS.map(col => (
            <BoardColumn
              key={col.id}
              col={col}
              tasks={filtered.filter(t => t.col === col.id)}
              isOver={overCol === col.id}
              draggingId={draggingId}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
              onDragOver={e => handleDragOver(e, col.id)}
              onDragLeave={() => setOverCol(null)}
              onDrop={e => handleDrop(e, col.id)}
              onCardClick={task => setModal({ task })}
              onAddTask={openNew}
            />
          ))}
        </div>
      </div>

      <footer style={{ padding: "10px 20px 24px", display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
        <span style={{ fontSize: 11, color: "#bbb", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em" }}>Deadline</span>
        {([
          { label: "Overdue", bg: "#FCEBEB", border: "#E24B4A", text: "#A32D2D" },
          { label: "≤1 day", bg: "#FAECE7", border: "#F0997B", text: "#993C1D" },
          { label: "≤3 days", bg: "#FAEEDA", border: "#EF9F27", text: "#854F0B" },
          { label: "≤7 days", bg: "#EAF3DE", border: "#97C459", text: "#3B6D11" },
        ] as const).map(l => (
          <span key={l.label} style={{ fontSize: 11, padding: "3px 9px", borderRadius: 20, background: l.bg, color: l.text, border: `1px solid ${l.border}` }}>
            {l.label}
          </span>
        ))}
      </footer>

      {/* ── Modal ── */}
      {modal && (
        <Modal
          task={modal.task}
          onClose={() => setModal(null)}
          onSave={handleSave}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}