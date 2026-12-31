import {
  Highlighter, Underline, Strikethrough,
  MessageSquare, Check
} from "lucide-react";

const colors = [
  { name: "Yellow", value: "#FDE68A" },
  { name: "Green", value: "#BBF7D0" },
  { name: "Blue", value: "#BFDBFE" },
  { name: "Pink", value: "#FBCFE8" },
];

export default function HighlightToolbar({
  onHighlight,
  onUnderline,
  onStrikethrough,
  onAddNote,
  activeColor,
}) {
  return (
    <div className="highlight-toolbar">
      <div className="toolbar-label">
        <Highlighter size={16} />
        <span>Annotate</span>
      </div>

      <div className="highlight-colors">
        {colors.map((color) => (
          <button
            key={color.name}
            className={`color-option ${
              activeColor === color.value ? "selected" : ""
            }`}
            style={{ backgroundColor: color.value }}
            title={`Highlight ${color.name}`}
            aria-label={`Highlight ${color.name}`}
            onClick={() => onHighlight?.(color.value)}
          >
            {activeColor === color.value && <Check size={13} />}
          </button>
        ))}
      </div>

      <span className="toolbar-divider" />

      <button
        className="toolbar-action"
        title="Underline selected text"
        onClick={onUnderline}
      >
        <Underline size={17} />
      </button>

      <button
        className="toolbar-action"
        title="Strikethrough selected text"
        onClick={onStrikethrough}
      >
        <Strikethrough size={17} />
      </button>

      <span className="toolbar-divider" />

      <button
        className="toolbar-action note-action"
        title="Add note"
        onClick={onAddNote}
      >
        <MessageSquare size={17} />
        <span>Note</span>
      </button>
    </div>
  );
}