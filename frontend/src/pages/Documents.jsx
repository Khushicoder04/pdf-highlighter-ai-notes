import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Upload, FileText, Search, MoreVertical,
  BookOpen, Trash2, FolderOpen
} from "lucide-react";
import UploadModal from "../components/UploadModal";

export default function Documents() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [documents, setDocuments] = useState([]);
  const [showUpload, setShowUpload] = useState(false);
  const [search, setSearch] = useState("");

  const addDocument = (file) => {
    if (!file || file.type !== "application/pdf") return;

    const fileUrl = URL.createObjectURL(file);

    const newDocument = {
      id: Date.now(),
      name: file.name,
      size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
      date: new Date().toLocaleDateString(),
      fileUrl,
    };

    setDocuments((current) => [newDocument, ...current]);
  };

  const openDocument = (doc) => {
    navigate(`/reader/${doc.id}`, {
      state: {
        fileUrl: doc.fileUrl,
        docName: doc.name,
      },
    });
  };

  const deleteDocument = (id) => {
    setDocuments((current) => {
      const selected = current.find((doc) => doc.id === id);
      if (selected) URL.revokeObjectURL(selected.fileUrl);
      return current.filter((doc) => doc.id !== id);
    });
  };

  const filteredDocuments = documents.filter((doc) =>
    doc.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-container">
      <div className="page-heading documents-heading">
        <div>
          <h1>My Documents</h1>
          <p>Manage your PDFs and continue learning.</p>
        </div>

        <button
          className="primary-btn"
          onClick={() => setShowUpload(true)}
        >
          <Upload size={17} />
          Upload PDF
        </button>
      </div>

      <div className="documents-toolbar">
        <div className="documents-search">
          <Search size={18} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search your documents..."
          />
        </div>

        <span className="document-count">
          {documents.length} documents
        </span>
      </div>

      {filteredDocuments.length > 0 ? (
        <div className="documents-grid">
          {filteredDocuments.map((doc) => (
            <div className="document-item" key={doc.id}>
              <div className="document-preview">
                <FileText size={42} />
                <span>PDF</span>
              </div>

              <div className="document-item-info">
                <div>
                  <h3 title={doc.name}>{doc.name}</h3>
                  <p>{doc.size} · Added {doc.date}</p>
                </div>

                <div className="document-item-actions">
                  <button
                    className="secondary-btn"
                    onClick={() => openDocument(doc)}
                  >
                    <BookOpen size={16} />
                    Open
                  </button>

                  <button
                    className="icon-button"
                    title="Delete document"
                    onClick={() => deleteDocument(doc.id)}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="documents-empty">
          <div className="empty-icon">
            {search ? <Search size={30} /> : <FolderOpen size={32} />}
          </div>

          <h2>{search ? "No documents found" : "Your library is empty"}</h2>

          <p>
            {search
              ? "Try searching with another document name."
              : "Upload your first PDF to start highlighting and creating AI notes."}
          </p>

          {!search && (
            <button
              className="primary-btn"
              onClick={() => setShowUpload(true)}
            >
              <Upload size={17} />
              Upload your first PDF
            </button>
          )}
        </div>
      )}

      {showUpload && (
        <UploadModal
          close={() => setShowUpload(false)}
          onUpload={addDocument}
        />
      )}
    </div>
  );
}