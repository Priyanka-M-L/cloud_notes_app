import React, { useEffect, useState } from "react";
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
  query,
  orderBy,
  onSnapshot,
} from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import "./Dashboard.css";

export default function Dashboard() {
  const { user } = useAuth();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [notes, setNotes] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  useEffect(() => {
    if (!user) return;

    console.log("USER:", user);

    const q = query(
      collection(db, "users", user.uid, "notes"),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      console.log("REALTIME:", data);

      setNotes(data);
    });

    return () => unsubscribe();
  }, [user]);

  const handleSaveNote = async () => {
    setError("");

    if (!user) {
      setError("Please login first");
      return;
    }

    if (!title.trim() || !content.trim()) {
      setError("Title and content cannot be empty");
      return;
    }

    try {
      if (editingId) {
        await updateDoc(doc(db, "users", user.uid, "notes", editingId), {
          title: title.trim(),
          content: content.trim(),
          updatedAt: serverTimestamp(),
        });
      } else {
        await addDoc(collection(db, "users", user.uid, "notes"), {
          title: title.trim(),
          content: content.trim(),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }

      setTitle("");
      setContent("");
      setEditingId(null);
    } catch (err) {
      console.error(err);
      setError("Failed to save note");
    }
  };

  const handleEdit = (note) => {
    setEditingId(note.id);
    setTitle(note.title || "");
    setContent(note.content || "");
  };

  const handleDelete = async (id) => {
    if (!user) {
      setError("Please login first");
      return;
    }

    if (!window.confirm("Delete this note?")) return;

    try {
      await deleteDoc(doc(db, "users", user.uid, "notes", id));
    } catch (err) {
      console.error(err);
      setError("Failed to delete note");
    }
  };

  const handleCancel = () => {
    setTitle("");
    setContent("");
    setEditingId(null);
    setError("");
  };

  if (!user) {
    return (
      <div className="login-prompt">
        Please login first
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-header">Create New Note</h2>

      <div style={{
        padding: "12px 16px",
        borderRadius: "8px",
        marginBottom: "20px",
        backgroundColor: isOnline ? "rgba(16, 185, 129, 0.1)" : "rgba(245, 158, 11, 0.1)",
        color: isOnline ? "#34d399" : "#fbbf24",
        border: `1px solid ${isOnline ? "rgba(16, 185, 129, 0.2)" : "rgba(245, 158, 11, 0.2)"}`,
        fontWeight: "500",
        display: "flex",
        alignItems: "center",
        gap: "8px"
      }}>
        <div style={{
          width: "8px",
          height: "8px",
          borderRadius: "50%",
          backgroundColor: isOnline ? "#34d399" : "#fbbf24",
          boxShadow: `0 0 8px ${isOnline ? "#34d399" : "#fbbf24"}`
        }} />
        {isOnline 
          ? "Connected to cloud" 
          : "Offline mode — changes will sync when internet returns"}
      </div>

      {error && <div className="error-message">{error}</div>}

      <input
        type="text"
        placeholder="Enter note title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="note-input"
      />

      <textarea
        placeholder="Write your note content..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="note-textarea"
      />

      <div className="button-group">
        <button type="button" onClick={handleSaveNote} className="btn-save">
          {editingId ? "Update Note" : "Save Note"}
        </button>

        <button
          type="button"
          onClick={handleCancel}
          className="btn-cancel"
        >
          Cancel
        </button>
      </div>

      <hr className="divider" />

      <h3 className="recent-notes-title">Recent Notes</h3>

      {notes.length === 0 && <div className="no-notes">No notes found. Start creating!</div>}

      <div className="notes-grid">
        {notes.map((note) => (
          <div key={note.id} className="note-card">
            <h4 className="note-card-title">{note.title}</h4>
            <p className="note-card-content">{note.content}</p>

            <div className="note-card-actions">
              <button type="button" onClick={() => handleEdit(note)} className="btn-edit">
                Edit
              </button>

              <button
                type="button"
                onClick={() => handleDelete(note.id)}
                className="btn-delete"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}