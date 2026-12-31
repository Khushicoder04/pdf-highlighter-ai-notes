import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import {
  ArrowLeft, FileText, Bookmark, Sparkles,
  MessageSquare, X, Send, PanelLeftClose
} from "lucide-react";

import PDFViewer from "../components/PDFViewer";
import HighlightToolbar from "../components/HighlightToolbar";

export default function Reader() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const fileUrl = location.state?.fileUrl;
  const docName = location.state?.docName || `Document ${id}`;

  const [totalPages, setTotalPages] = useState(0);
  const [selectedText, setSelectedText] = useState("");
  const [activeColor, setActiveColor] = useState("#FDE68A");
  const [annotations, setAnnotations] = useState([]);
  const [showNote, setShowNote] = useState(false);
  const [noteText, setNoteText] = useState("");
  const [activePanel, setActivePanel] = useState("notes");

  const addAnnotation = (type, color = null) => {
    if (!selectedText) {
      alert("Select some text in the PDF first.");
      return;
    }

    setAnnotations((current) => [
      ...current,
      {
        id: Date.now(),
        text: selectedText,
        type,
        color,
        note: "",
      },
    ]);

    setSelectedText("");
    window.getSelection()?.removeAllRanges();
  };

  const saveNote = () => {
    if (!noteText.trim()) return;

    setAnnotations((current) => [
      ...current,
      {
        id: Date.now(),
        text: selectedText || "Page note",
        type: "note",
        note: noteText.trim(),
      },
    ]);

    setNoteText("");
    setSelectedText("");
    setShowNote(false);
  };

  const removeAnnotation = (id) => {
    setAnnotations((current) =>
      current.filter((item) => item.id !== id)
    );
  };

  if (!fileUrl) {
    return (
      <div className="reader-no-file">
        <div className="empty-icon">
          <FileText size={34} />
        </div>
        <h2>PDF not selected</h2>
        <p>Open a document from your library to start reading.</p>
        <button
          className="primary-btn"
          onClick={() => navigate("/documents")}
        >
          <ArrowLeft size={17} />
          Go to My Documents
        </button>
      </div>
    );
  }

  return (
    <div className="reader-page">
      <div className="reader-topbar">
        <button
          className="back-button"
          onClick={() => navigate("/documents")}
        >
          <ArrowLeft size={18} />
          <span>Documents</span>
        </button>

        <div className="reader-file-name">
          <FileText size={18} />
          <strong>{docName}</strong>
        </div>

        <div className="reader-top-actions">
          <span className="saved-indicator">Local session</span>
          <button className="icon-button" title="Bookmark">
            <Bookmark size={19} />
          </button>
        </div>
      </div>

      <div className="reader-workspace">
        <aside className="reader-left-panel">
          <div className="reader-panel-heading">
            <strong>Document pages</strong>
            <PanelLeftClose size={17} />
          </div>

          <div className="reader-thumbnail-list">
            {Array.from({ length: totalPages }, (_, index) => (
              <div className="reader-thumbnail" key={index}>
                <div className="thumbnail-number">{index + 1}</div>
                <div className="thumbnail-preview">
                  <FileText size={25} />
                </div>
              </div>
            ))}

            {!totalPages && (
              <p className="panel-empty-text">
                Page thumbnails will appear here.
              </p>
            )}
          </div>
        </aside>

        <section className="reader-center-panel">
          <div className="reader-annotation-bar">
            <HighlightToolbar
              activeColor={activeColor}
              onHighlight={(color) => {
                setActiveColor(color);
                addAnnotation("highlight", color);
              }}
              onUnderline={() => addAnnotation("underline")}
              onStrikethrough={() => addAnnotation("strikethrough")}
              onAddNote={() => setShowNote(true)}
            />
          </div>

          <PDFViewer
            file={fileUrl}
            onDocumentLoad={setTotalPages}
            onTextSelection={setSelectedText}
          />

          {selectedText && (
            <div className="selection-preview">
              <span>Selected text:</span>
              <p>{selectedText}</p>
              <button
                className="icon-button"
                onClick={() => setSelectedText("")}
                title="Clear selection"
              >
                <X size={16} />
              </button>
            </div>
          )}
        </section>

        <aside className="reader-right-panel">
          <div className="reader-panel-heading">
            <div className="ai-panel-title">
              <Sparkles size={18} />
              <strong>AI Study Assistant</strong>
            </div>
          </div>

          <div className="reader-panel-tabs">
            <button
              className={activePanel === "notes" ? "active" : ""}
              onClick={() => setActivePanel("notes")}
            >
              Notes
            </button>
            <button
              className={activePanel === "ai" ? "active" : ""}
              onClick={() => setActivePanel("ai")}
            >
              AI Tools
            </button>
          </div>

          {activePanel === "notes" ? (
            <div className="annotation-list">
              <div className="annotation-heading">
                <strong>My annotations</strong>
                <span>{annotations.length}</span>
              </div>

              {annotations.length ? (
                annotations.map((item) => (
                  <div className="annotation-card" key={item.id}>
                    <div className="annotation-card-top">
                      <span className={`annotation-type ${item.type}`}>
                        {item.type}
                      </span>
                      <button
                        className="icon-button"
                        onClick={() => removeAnnotation(item.id)}
                        title="Delete annotation"
                      >
                        <X size={15} />
                      </button>
                    </div>

                    {item.type === "highlight" && (
                      <div
                        className="annotation-color-line"
                        style={{ background: item.color }}
                      />
                    )}

                    <p>{item.text}</p>

                    {item.note && (
                      <p className="annotation-note">{item.note}</p>
                    )}
                  </div>
                ))
              ) : (
                <div className="panel-empty">
                  <MessageSquare size={27} />
                  <strong>No annotations yet</strong>
                  <p>Select text in your PDF and use the toolbar to annotate it.</p>
                </div>
              )}
            </div>
          ) : (
            <div className="reader-ai-tools">
              <div className="ai-tool-card">
                <Sparkles size={20} />
                <strong>Summarize PDF</strong>
                <p>Generate a short overview of this document.</p>
                <span>AI integration coming next</span>
              </div>

              <div className="ai-tool-card">
                <MessageSquare size={20} />
                <strong>Ask questions</strong>
                <p>Ask questions about the document content.</p>
                <button
                  className="secondary-btn"
                  onClick={() => navigate("/chat")}
                >
                  Open AI Chat
                </button>
              </div>
            </div>
          )}
        </aside>
      </div>

      {showNote && (
        <div className="modal-backdrop" onClick={() => setShowNote(false)}>
          <div
            className="upload-modal note-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setShowNote(false)}
            >
              <X size={20} />
            </button>

            <div className="modal-icon">
              <MessageSquare size={23} />
            </div>

            <h2>Add a note</h2>
            <p>Write something you want to remember.</p>

            <textarea
              className="note-textarea"
              value={noteText}
              onChange={(event) => setNoteText(event.target.value)}
              placeholder="Write your note here..."
              rows={5}
            />

            <button
              className="primary-btn full-btn"
              disabled={!noteText.trim()}
              onClick={saveNote}
            >
              <Send size={16} />
              Save note
            </button>
          </div>
        </div>
      )}
    </div>
  );
}