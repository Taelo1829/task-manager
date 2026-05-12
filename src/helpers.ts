import type { CSSProperties } from "react";
import type { DeadlineBadge } from "./interfaces";

let _idCounter = 100;

export const newId = (): string => `card-${++_idCounter}`;

export function daysUntil(dateStr: string): number | null {
    if (!dateStr) return null;
    return Math.ceil((new Date(dateStr).getTime() - Date.now()) / 86_400_000);
}

export function deadlineStyle(dateStr: string, isDone: boolean): CSSProperties {
    if (!dateStr || isDone) return {};
    const d = daysUntil(dateStr);
    if (d === null) return {};
    if (d < 0) return { borderLeft: "3px solid #E24B4A", background: "rgba(252,235,235,0.5)" };
    if (d <= 1) return { borderLeft: "3px solid #E24B4A", background: "rgba(252,235,235,0.35)" };
    if (d <= 3) return { borderLeft: "3px solid #EF9F27", background: "rgba(250,238,218,0.4)" };
    if (d <= 7) return { borderLeft: "3px solid #F0997B", background: "rgba(250,236,231,0.3)" };
    return {};
}

export function deadlineBadge(dateStr: string, isDone: boolean): DeadlineBadge | null {
    if (!dateStr || isDone) return null;
    const d = daysUntil(dateStr);
    if (d === null) return null;
    if (d < 0) return { label: `${Math.abs(d)}d overdue`, color: "#A32D2D", bg: "#FCEBEB" };
    if (d === 0) return { label: "Due today", color: "#A32D2D", bg: "#FCEBEB" };
    if (d === 1) return { label: "Due tomorrow", color: "#993C1D", bg: "#FAECE7" };
    if (d <= 3) return { label: `${d}d left`, color: "#854F0B", bg: "#FAEEDA" };
    if (d <= 7) return { label: `${d}d left`, color: "#3B6D11", bg: "#EAF3DE" };
    return { label: `${d}d left`, color: "#5F5E5A", bg: "#F1EFE8" };
}