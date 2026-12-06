const PALETTE = [
    ["#e0e7ff", "#4338ca"],
    ["#dcfce7", "#15803d"],
    ["#fef3c7", "#b45309"],
    ["#fce7f3", "#be185d"],
    ["#e0f2fe", "#0369a1"],
    ["#f3e8ff", "#7e22ce"],
];

function initials(name = "") {
    const parts = name.trim().split(/[\s@._-]+/).filter(Boolean);
    if (parts.length === 0) return "?";
    return (parts[0][0] + (parts[1]?.[0] || "")).toUpperCase();
}

function Avatar({ name = "", size = 36 }) {
    let hash = 0;
    for (const ch of name) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
    const [bg, fg] = PALETTE[hash % PALETTE.length];

    return (
        <span
            className="avatar"
            style={{ background: bg, color: fg, width: size, height: size, fontSize: size * 0.4 }}
            aria-hidden="true"
        >
            {initials(name)}
        </span>
    );
}

export default Avatar;
