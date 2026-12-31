
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Files, Highlighter, FileText, Bookmark, Upload,
  Sparkles, BookOpen, ChevronRight
} from "lucide-react";
import UploadModal from "../components/UploadModal";

const documents = [
  { name:"Machine Learning Fundamentals", pages:48, size:"4.2 MB", progress:72, color:"purple" },
  { name:"Computer Networks Notes", pages:32, size:"2.8 MB", progress:45, color:"blue" },
  { name:"Database Management Systems", pages:65, size:"5.1 MB", progress:88, color:"green" },
  { name:"Artificial Intelligence Research", pages:24, size:"3.6 MB", progress:20, color:"orange" }
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [uploadOpen, setUploadOpen] = useState(false);

  const stats = [
    ["Total Documents","24",Files,"purple"],
    ["Total Highlights","156",Highlighter,"yellow"],
    ["Notes Generated","38",FileText,"green"],
    ["Bookmarked Pages","42",Bookmark,"blue"]
  ];

  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Good morning, Khushi 👋</h1>
          <p>Ready to learn something new today?</p>
        </div>
        <button className="primary-btn" onClick={() => setUploadOpen(true)}>
          <Upload size={17}/> Upload PDF
        </button>
      </div>

      <section className="stats-grid">
        {stats.map(([label,value,Icon,color]) => (
          <div className="stat-card" key={label}>
            <div className={`stat-icon ${color}`}><Icon size={21}/></div>
            <p>{label}</p>
            <h2>{value}</h2>
            <small>Across your workspace</small>
          </div>
        ))}
      </section>

      <div className="content-grid">
        <section>
          <div className="section-heading">
            <div>
              <h2>Recent documents</h2>
              <p>Pick up where you left off</p>
            </div>
            <button className="text-btn" onClick={() => navigate("/documents")}>
              View all <ChevronRight size={16}/>
            </button>
          </div>

          <div className="document-grid">
            {documents.map((doc,index) => (
              <article className="document-card" key={doc.name}>
                <div className={`doc-preview ${doc.color}`}>
                  <FileText size={38}/>
                  <span>PDF</span>
                </div>
                <div className="doc-info">
                  <strong>{doc.name}</strong>
                  <small>{doc.pages} pages · {doc.size}</small>

                  <div className="progress-label">
                    <span>Reading progress</span>
                    <b>{doc.progress}%</b>
                  </div>
                  <div className="progress-track">
                    <div style={{width:`${doc.progress}%`}}/>
                  </div>

                  <button
                    className="open-doc"
                    onClick={() => navigate(`/reader/${index+1}`)}
                  >
                    Continue reading <ChevronRight size={15}/>
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="section-heading continue-heading">
            <div>
              <h2>Continue reading</h2>
              <p>Your recently opened document</p>
            </div>
          </div>

          <div className="continue-card">
            <div className="continue-icon"><BookOpen/></div>
            <div className="continue-info">
              <strong>Machine Learning Fundamentals</strong>
              <small>Page 35 of 48 · Recently opened</small>
            </div>
            <button className="secondary-btn" onClick={() => navigate("/reader/1")}>
              Resume reading
            </button>
          </div>
        </section>

        <aside className="right-column">
          <div className="ai-card">
            <div className="ai-card-icon"><Sparkles/></div>
            <span className="eyebrow">AI STUDY ASSISTANT</span>
            <h2>Learn smarter with AI</h2>
            <p>Transform your PDFs into summaries, study notes and flashcards.</p>

            <button onClick={() => navigate("/notes")}>
              Explore AI Notes <ChevronRight size={17}/>
            </button>

            <div className="ai-features">
              <div>✓ Smart summaries</div>
              <div>✓ Key point extraction</div>
              <div>✓ Chapter-wise notes</div>
            </div>
          </div>

          <div className="quick-card">
            <h3>Quick actions</h3>
            <button onClick={() => setUploadOpen(true)}>
              <Upload size={17}/> Upload document
            </button>
            <button onClick={() => navigate("/flashcards")}>
              <BookOpen size={17}/> Study flashcards
            </button>
            <button onClick={() => navigate("/bookmarks")}>
              <Bookmark size={17}/> View bookmarks
            </button>
          </div>
        </aside>
      </div>

      {uploadOpen && (
        <UploadModal close={() => setUploadOpen(false)}/>
      )}
    </>
  );
}
