import type { DragEvent } from "react";
import type { ColId, Priority, TagName } from "./types";


export interface TeamMember {
    id: string;
    name: string;
    initials: string;
    color: string;
}

export interface Column {
    id: ColId;
    label: string;
    accent: string;
}

export interface Task {
    id: string;
    title: string;
    desc: string;
    col: ColId;
    priority: Priority;
    assignees: string[];
    deadline: string;
    tags: TagName[];
    created: number;
}

export interface DeadlineBadge {
    label: string;
    color: string;
    bg: string;
}

export interface ModalState {
    task: Task;
}

export interface AvatarProps {
    member: TeamMember;
    size?: number;
    overlap?: boolean;
}

export interface CardProps {
    task: Task;
    isDragging: boolean;
    onClick: () => void;
    onDragStart: (e: DragEvent<HTMLDivElement>) => void;
    onDragEnd: () => void;
}

export interface ColumnProps {
    col: Column;
    tasks: Task[];
    isOver: boolean;
    draggingId: string | null;
    onDragStart: (e: DragEvent<HTMLDivElement>, id: string) => void;
    onDragEnd: () => void;
    onDragOver: (e: DragEvent<HTMLDivElement>) => void;
    onDragLeave: () => void;
    onDrop: (e: DragEvent<HTMLDivElement>) => void;
    onCardClick: (task: Task) => void;
    onAddTask: (colId: ColId) => void;
}

export interface ModalProps {
    task: Task;
    onClose: () => void;
    onSave: (t: Task) => void;
    onDelete: (id: string) => void;
}

