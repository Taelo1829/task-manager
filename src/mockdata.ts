import type { Column, Task, TeamMember } from "./interfaces";
import type { Priority, TagName } from "./types";

const TEAM: TeamMember[] = [
    { id: "t1", name: "Taelo S", initials: "TS", color: "#5DCAA5" },
    { id: "t2", name: "Steve M", initials: "SM", color: "#7F77DD" },
    { id: "t3", name: "Douglas A", initials: "DA", color: "#D4537E" },
    { id: "t4", name: "Tshepo M", initials: "TM", color: "#378ADD" },
    { id: "t5", name: "Ramodise M", initials: "RM", color: "#EF9F27" },
];

const COLUMNS: Column[] = [
    { id: "backlog", label: "Backlog", accent: "#888780" },
    { id: "todo", label: "To Do", accent: "#378ADD" },
    { id: "wip", label: "In Progress", accent: "#EF9F27" },
    { id: "review", label: "In Review", accent: "#7F77DD" },
    { id: "done", label: "Done", accent: "#1D9E75" },
];

const PRIORITIES: Priority[] = ["low", "medium", "high", "critical"];

const PRIORITY_COLOR: Record<Priority, { bg: string; text: string; border: string }> = {
    low: { bg: "#EAF3DE", text: "#3B6D11", border: "#97C459" },
    medium: { bg: "#FAEEDA", text: "#854F0B", border: "#EF9F27" },
    high: { bg: "#FAECE7", text: "#993C1D", border: "#F0997B" },
    critical: { bg: "#FCEBEB", text: "#A32D2D", border: "#E24B4A" },
};

const TAGS: TagName[] = ["frontend", "backend", "design", "bug", "feature", "docs", "infra", "api"];

const TAG_COLORS: Record<TagName, string> = {
    frontend: "#5DCAA5", backend: "#378ADD", design: "#7F77DD",
    bug: "#E24B4A", feature: "#EF9F27", docs: "#888780",
    infra: "#D4537E", api: "#1D9E75",
};


const INITIAL_TASKS: Task[] = [
    { id: "c1", title: "Design system tokens", desc: "Define color ramps, spacing, and typography scale.", col: "done", priority: "high", assignees: ["t1", "t2"], deadline: "", tags: ["design"], created: Date.now() - 8e9 },
    { id: "c2", title: "API authentication flow", desc: "Implement OAuth2 + JWT refresh tokens.", col: "review", priority: "critical", assignees: ["t3"], deadline: new Date(Date.now() + 172800000).toISOString().split("T")[0], tags: ["api", "backend"], created: Date.now() - 4e9 },
    { id: "c3", title: "Dashboard charts", desc: "Build recharts-based analytics dashboard.", col: "wip", priority: "medium", assignees: ["t2", "t4"], deadline: new Date(Date.now() + 259200000).toISOString().split("T")[0], tags: ["frontend", "feature"], created: Date.now() - 3e9 },
    { id: "c4", title: "Fix login redirect bug", desc: "Users get stuck after password reset.", col: "wip", priority: "high", assignees: ["t1"], deadline: new Date(Date.now() + 86400000).toISOString().split("T")[0], tags: ["bug"], created: Date.now() - 1e9 },
    { id: "c5", title: "Write API docs", desc: "Document all REST endpoints with examples.", col: "todo", priority: "low", assignees: ["t5"], deadline: new Date(Date.now() + 604800000).toISOString().split("T")[0], tags: ["docs", "api"], created: Date.now() - 5e9 },
    { id: "c6", title: "Mobile responsive nav", desc: "Collapse sidebar into hamburger on small screens.", col: "todo", priority: "medium", assignees: ["t4"], deadline: new Date(Date.now() + 432000000).toISOString().split("T")[0], tags: ["frontend"], created: Date.now() - 2e9 },
    { id: "c7", title: "Database indexing", desc: "Add composite indexes for query performance.", col: "backlog", priority: "medium", assignees: [], deadline: "", tags: ["backend", "infra"], created: Date.now() - 7e9 },
    { id: "c8", title: "Onboarding flow", desc: "Multi-step onboarding wizard for new users.", col: "backlog", priority: "low", assignees: ["t2", "t3", "t5"], deadline: "", tags: ["feature", "design"], created: Date.now() - 6e9 },
    { id: "c9", title: "CI/CD pipeline setup", desc: "GitHub Actions for deploy to staging + prod.", col: "backlog", priority: "high", assignees: ["t1"], deadline: new Date(Date.now() - 86400000).toISOString().split("T")[0], tags: ["infra"], created: Date.now() - 9e9 },
];


export { TEAM, COLUMNS, PRIORITIES, PRIORITY_COLOR, TAGS, TAG_COLORS, INITIAL_TASKS };