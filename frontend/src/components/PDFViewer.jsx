import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import {
  ChevronLeft, ChevronRight, ZoomIn, ZoomOut,
  RotateCcw, FileText
} from "lucide-react";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

// Configure the PDF.js worker for Vite.
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

export default function PDFViewer({
  file,
  onDocumentLoad,
  onTextSelection,
}) {
  const [numPages, setNumPages] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(1.1);
  const [error, setError] = useState("");

  const handleLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
    setPageNumber(1);
    setError("");
    onDocumentLoad?.(numPages);
  };

  const handleSelection = () => {
    const selectedText = window.getSelection()?.toString().trim();

    if (selectedText) {
      onTextSelection?.(selectedText);
    }
  };

  if (!file) {
    return (
      <div className="pdf-empty">
        <FileText size={48} />
        <h2>No PDF selected</h2>
        <p>Choose a PDF document to start reading.</p>
      </div>
    );
  }

  return (
    <div className="pdf-viewer">
      <div className="pdf-controls">
        <div className="pdf-page-controls">
          <button
            className="icon-button"
            disabled={pageNumber <= 1}
            onClick={() => setPageNumber((page) => page - 1)}
            title="Previous page"
          >
            <ChevronLeft size={19} />
          </button>

          <span>
            Page <strong>{pageNumber}</strong> of {numPages || "—"}
          </span>

          <button
            className="icon-button"
            disabled={pageNumber >= numPages}
            onClick={() => setPageNumber((page) => page + 1)}
            title="Next page"
          >
            <ChevronRight size={19} />
          </button>
        </div>

        <div className="pdf-zoom-controls">
          <button
            className="icon-button"
            disabled={scale <= 0.6}
            onClick={() => setScale((value) => Math.max(0.6, value - 0.1))}
            title="Zoom out"
          >
            <ZoomOut size={18} />
          </button>

          <span>{Math.round(scale * 100)}%</span>

          <button
            className="icon-button"
            disabled={scale >= 2}
            onClick={() => setScale((value) => Math.min(2, value + 0.1))}
            title="Zoom in"
          >
            <ZoomIn size={18} />
          </button>

          <button
            className="icon-button"
            onClick={() => setScale(1.1)}
            title="Reset zoom"
          >
            <RotateCcw size={16} />
          </button>
        </div>
      </div>

      {error && <div className="pdf-error">{error}</div>}

      <div className="pdf-page-container" onMouseUp={handleSelection}>
        <Document
          file={file}
          onLoadSuccess={handleLoadSuccess}
          onLoadError={() => setError("Unable to open this PDF. Please try another file.")}
          loading={<div className="pdf-loading">Loading PDF...</div>}
          error={<div className="pdf-error">Could not load this PDF.</div>}
        >
          <Page
            pageNumber={pageNumber}
            scale={scale}
            renderTextLayer
            renderAnnotationLayer
          />
        </Document>
      </div>
    </div>
  );
}