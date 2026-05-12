import { PRIORITY_COLOR } from "../mockdata";
import type { Priority } from "../types";

export function PriorityBadge({ priority }: { priority: Priority }) {
    const c = PRIORITY_COLOR[priority];
    return (
        <span style={{
            fontSize: 10, fontWeight: 600, letterSpacing: "0.06em",
            padding: "2px 7px", borderRadius: 20,
            background: c.bg, color: c.text, border: `1px solid ${c.border}`,
            textTransform: "uppercase", flexShrink: 0,
        }}>{priority}</span>
    );
}