
import { useState } from "react";
import { Upload, X, FileText } from "lucide-react";

export default function UploadModal({ close, onUpload }) {
  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);

  const handleUpload = () => {
    if (!file) return;
    onUpload?.(file);
    close();
  };

  return (
    <div className="modal-backdrop" onClick={close}>
      <div
        className="upload-modal"
        onClick={e => e.stopPropagation()}
      >
        <button className="modal-close" onClick={close}>
          <X size={20}/>
        </button>

        <div className="modal-icon">
          <Upload size={24}/>
        </div>

        <h2>Upload your PDF</h2>
        <p>Add a document to your personal study library.</p>

        <label
          className={`drop-zone ${dragging ? "dragging" : ""}`}
          onDragOver={e => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={e => {
            e.preventDefault();
            setDragging(false);
            const selected = e.dataTransfer.files[0];
            if (selected?.type === "application/pdf") setFile(selected);
          }}
        >
          {file ? <FileText size={30}/> : <Upload size={30}/>}

          <strong>{file ? file.name : "Choose or drop a PDF file"}</strong>

          <span>PDF documents only</span>

          <input
            type="file"
            accept=".pdf,application/pdf"
            onChange={e => setFile(e.target.files[0] || null)}
          />
        </label>

        <button
          className="primary-btn full-btn"
          disabled={!file}
          onClick={handleUpload}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
