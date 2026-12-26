
import { useEffect, useRef, useState } from "react";
import {
  Download,
  Eye,
  FileText,
  Search,
  UploadCloud,
  Trash2
} from "lucide-react";
import api from "../api";
import { useAuth } from "../context/AuthContext.jsx";

function formatSize(bytes = 0) {
  if (!bytes) return "PDF document";

  return bytes < 1024 * 1024
    ? `${(bytes / 1024).toFixed(0)} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function Home() {
  const { user, token } = useAuth();

  const fileRef = useRef(null);

  const [pdfs, setPdfs] = useState([]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  async function loadPdfs() {
    try {
      const { data } = await api.get("/pdfs");
      setPdfs(data.pdfs || []);
    } catch {
      setMessage("Could not load PDFs. Check that the backend is running.");
    }
  }

  useEffect(() => {
    loadPdfs();
  }, []);

  async function upload(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (
      file.type !== "application/pdf" ||
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      setMessage("Please choose a PDF file.");
      event.target.value = "";
      return;
    }

    const form = new FormData();

    form.append("pdf", file);
    form.append("title", file.name);
    form.append("uploadedBy", user?.name || "Library user");

    setLoading(true);
    setMessage("");

    try {
      await api.post("/pdfs/upload", form, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setMessage("PDF uploaded successfully.");
      await loadPdfs();
    } catch (err) {
      setMessage(
        err.response?.data?.message ||
        "Upload failed. Check Cloudinary setup and the 20 MB limit."
      );
    } finally {
      setLoading(false);
      event.target.value = "";
    }
  }

  async function deletePdf(pdf) {
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete "${pdf.title}"?`
    );

    if (!confirmed) return;

    setDeletingId(pdf._id);
    setMessage("");

    try {
      await api.delete(`/pdfs/${pdf._id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setPdfs((currentPdfs) =>
        currentPdfs.filter((item) => item._id !== pdf._id)
      );

      setMessage("PDF deleted successfully.");
    } catch (err) {
      setMessage(
        err.response?.data?.message || "Could not delete this PDF."
      );
    } finally {
      setDeletingId(null);
    }
  }

  const filtered = pdfs.filter((pdf) =>
    pdf.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">YOUR DOCUMENT SPACE</p>
          <h1>All your PDFs, in one place.</h1>
          <p className="muted">
            Browse, read and download documents from the library.
          </p>
        </div>

        {user && (
          <div>
            <input
              ref={fileRef}
              type="file"
              accept="application/pdf,.pdf"
              hidden
              onChange={upload}
            />

            <button
              className="button button-primary"
              onClick={() => fileRef.current?.click()}
              disabled={loading}
            >
              <UploadCloud size={18} />
              {loading ? "Uploading..." : "Upload PDF"}
            </button>
          </div>
        )}
      </section>

      {message && <div className="notice">{message}</div>}

      <section className="library-section">
        <div className="section-heading">
          <div>
            <h2>PDF Library</h2>
            <p className="muted">
              {pdfs.length} document{pdfs.length === 1 ? "" : "s"}
            </p>
          </div>

          <div className="search-box">
            <Search size={17} />
            <input
              placeholder="Search PDFs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="empty">
            <FileText size={38} />
            <h3>No PDFs found</h3>
            <p className="muted">
              {search
                ? "Try another search."
                : "Uploaded documents will appear here."}
            </p>
          </div>
        ) : (
          <div className="pdf-grid">
            {filtered.map((pdf) => (
              <article className="pdf-card" key={pdf._id}>
                <div className="pdf-icon">
                  <FileText size={27} />
                </div>

                <div className="pdf-info">
                  <h3 title={pdf.title}>{pdf.title}</h3>
                  <p className="muted">{formatSize(pdf.fileSize)}</p>
                </div>

                <div className="pdf-actions">
                  <a
                    className="button button-light"
                    href={pdf.fileUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Eye size={16} /> View
                  </a>

                  <a
                    className="button button-primary"
                    href={pdf.fileUrl}
                    target="_blank"
                    rel="noreferrer"
                    download
                  >
                    <Download size={16} /> Download
                  </a>

                  {user && (
                    <button
                      className="button button-light"
                      onClick={() => deletePdf(pdf)}
                      disabled={deletingId === pdf._id}
                      title="Delete PDF"
                    >
                      <Trash2 size={16} />
                      {deletingId === pdf._id ? "Deleting..." : "Delete"}
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
