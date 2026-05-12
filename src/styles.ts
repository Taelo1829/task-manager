import type { CSSProperties } from "react";

const labelStyle: CSSProperties = {
    fontSize: 11, fontWeight: 700, color: "#888", letterSpacing: "0.05em",
    textTransform: "uppercase", display: "block", marginBottom: 5,
};
const inputStyle: CSSProperties = {
    width: "100%", padding: "8px 10px", border: "1px solid #ddd", borderRadius: 8,
    fontSize: 13, color: "#1a1a1a", background: "#fafafa", marginBottom: 14,
    boxSizing: "border-box", outline: "none", fontFamily: "inherit",
};
const btnStyle: CSSProperties = {
    padding: "8px 18px", borderRadius: 8, fontSize: 13, fontWeight: 600,
    cursor: "pointer", transition: "opacity 0.15s",
};

export { labelStyle, inputStyle, btnStyle }