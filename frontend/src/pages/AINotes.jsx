import { useState } from "react";
import {
  Sparkles, FileText, Copy, Download, RefreshCw,
  ChevronDown, List, BookOpen, Check
} from "lucide-react";

const sampleNotes = [
  {
    title: "Introduction to Machine Learning",
    type: "Overview",
    content: "Machine Learning is a branch of Artificial Intelligence that enables computers to learn patterns from data and make predictions without being explicitly programmed.",
  },
  {
    title: "Types of Machine Learning",
    type: "Key concept",
    content: "Supervised learning uses labeled data. Unsupervised learning discovers hidden patterns in unlabeled data. Reinforcement learning learns through rewards and penalties.",
  },
  {
    title: "Important Algorithms",
    type: "Study notes",
    content: "Common algorithms include Linear Regression, Logistic Regression, Decision Trees, Random Forest, Support Vector Machines, K-Means Clustering and Neural Networks.",
  },
];

export default function AINotes() {
  const [summaryType, setSummaryType] = useState("Detailed");
  const [noteStyle, setNoteStyle] = useState("Structured");
  const [selectedDocument, setSelectedDocument] = useState("Machine Learning.pdf");
  const [generated, setGenerated] = useState(true);
  const [copied, setCopied] = useState(false);

  const copyNotes = async () => {
    const content = sampleNotes
      .map((note) => `${note.title}\n${note.content}`)
      .join("\n\n");

    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      alert("Unable to copy. Please copy the notes manually.");
    }
  };

  return (
    <div className="ai-notes-page">
      <div className="page-heading">
        <div>
          <h1>AI Notes Generator</h1>
          <p>Transform lengthy PDFs into clear, structured study notes.</p>
        </div>
        <div className="ai-heading-icon">
          <Sparkles size={23} />
        </div>
      </div>

      <div className="notes-generator-layout">
        <section className="notes-settings-card">
          <div className="notes-section-title">
            <FileText size={19} />
            <h2>Generation settings</h2>
          </div>

          <label className="notes-field-label">Select document</label>
          <div className="custom-select-wrap">
            <select
              value={selectedDocument}
              onChange={(e) => setSelectedDocument(e.target.value)}
            >
              <option>Machine Learning.pdf</option>
              <option>Data Structures.pdf</option>
              <option>Database Management.pdf</option>
            </select>
            <ChevronDown size={16} />
          </div>

          <label className="notes-field-label">Summary length</label>
          <div className="choice-grid">
            {["Short", "Detailed", "Comprehensive"].map((type) => (
              <button
                key={type}
                className={summaryType === type ? "choice-card selected" : "choice-card"}
                onClick={() => setSummaryType(type)}
              >
                {type}
              </button>
            ))}
          </div>

          <label className="notes-field-label">Notes format</label>
          <div className="custom-select-wrap">
            <select
              value={noteStyle}
              onChange={(e) => setNoteStyle(e.target.value)}
            >
              <option>Structured</option>
              <option>Bullet points</option>
              <option>Exam preparation</option>
              <option>Chapter-wise</option>
            </select>
            <ChevronDown size={16} />
          </div>

          <div className="notes-info">
            <Sparkles size={17} />
            <p>Your generated notes will include important concepts, definitions and key takeaways.</p>
          </div>

          <button
            className="primary-btn full-btn"
            onClick={() => setGenerated(true)}
          >
            <Sparkles size={17} />
            Generate AI Notes
          </button>
        </section>

        <section className="generated-notes-card">
          <div className="generated-notes-header">
            <div>
              <span className="eyebrow">GENERATED STUDY MATERIAL</span>
              <h2>Study Notes</h2>
              <p>{selectedDocument}</p>
            </div>

            <div className="notes-header-actions">
              <button className="icon-button" title="Regenerate" onClick={() => setGenerated(false)}>
                <RefreshCw size={17} />
              </button>
              <button className="secondary-btn" onClick={copyNotes}>
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          {generated ? (
            <div className="generated-notes-content">
              <div className="notes-meta">
                <span><BookOpen size={14} /> {summaryType} summary</span>
                <span><List size={14} /> {noteStyle} format</span>
              </div>

              {sampleNotes.map((note, index) => (
                <article className="study-note" key={note.title}>
                  <div className="study-note-title">
                    <span className="note-number">{index + 1}</span>
                    <h3>{note.title}</h3>
                    <span className="note-category">{note.type}</span>
                  </div>
                  <p>{note.content}</p>
                </article>
              ))}

              <div className="notes-takeaway">
                <Sparkles size={18} />
                <div>
                  <strong>Key takeaway</strong>
                  <p>Understand the fundamental concepts first, then focus on comparing algorithms and their practical applications.</p>
                </div>
              </div>

              <button
                className="secondary-btn export-notes-btn"
                onClick={() => {
                  const content = sampleNotes
                    .map((note) => `${note.title}\n${note.content}`)
                    .join("\n\n");
                  const blob = new Blob([content], { type: "text/plain" });
                  const url = URL.createObjectURL(blob);
                  const link = document.createElement("a");
                  link.href = url;
                  link.download = "AI-Study-Notes.txt";
                  link.click();
                  URL.revokeObjectURL(url);
                }}
              >
                <Download size={16} />
                Export as TXT
              </button>
            </div>
          ) : (
            <div className="notes-placeholder">
              <Sparkles size={30} />
              <h3>Ready to generate notes</h3>
              <p>Choose your settings and generate your study notes.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}