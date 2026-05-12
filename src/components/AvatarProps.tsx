import type { AvatarProps } from "../interfaces";

export function Avatar({ member, size = 28, overlap = false }: AvatarProps) {
    return (
        <div
            title={member.name}
            style={{
                width: size, height: size, borderRadius: "50%", background: member.color,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: size * 0.37, fontWeight: 600, color: "#fff",
                border: overlap ? "2px solid #fff" : "none",
                flexShrink: 0, cursor: "default", userSelect: "none",
                fontFamily: "'DM Mono', monospace",
            }}
        >{member.initials}</div>
    );
}