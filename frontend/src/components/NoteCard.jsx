import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';
import './NoteCard.css';

const NoteCard = ({ note, onEdit, onDelete }) => {
  // Format date safely
  const formatDate = (timestamp) => {
    if (!timestamp) return 'Just now';
    // Handle Firestore Timestamp object or Date
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <div className="note-card">
      <div className="note-card-header">
        <h3 className="note-card-title">{note.title}</h3>
        <div className="note-card-actions">
          <button className="icon-btn edit-btn" onClick={() => onEdit(note)}>
            <Edit2 size={16} />
          </button>
          <button className="icon-btn delete-btn" onClick={() => onDelete(note.id)}>
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      <p className="note-card-content">{note.content}</p>
      <div className="note-card-footer">
        <span className="note-date">
          Updated: {formatDate(note.updatedAt || note.createdAt)}
        </span>
      </div>
    </div>
  );
};

export default NoteCard;
