import { TAG_COLORS } from "../mockdata";
import type { TagName } from "../types";

export function TagChip({ tag }: { tag: TagName }) {
    const color = TAG_COLORS[tag];
    return (
        <span style={{
            fontSize: 10, padding: "2px 7px", borderRadius: 20,
            background: color + "22", color,
            border: `1px solid ${color}55`, fontWeight: 500,
        }}>{tag}</span>
    );
}
