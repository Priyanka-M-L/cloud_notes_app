import React, { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';
import './NoteEditor.css';

const NoteEditor = ({ note, onSave, onCancel }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  // When 'note' changes, update the local state
  useEffect(() => {
    if (note) {
      setTitle(note.title || '');
      setContent(note.content || '');
    } else {
      setTitle('');
      setContent('');
    }
  }, [note]);

  const handleTitleChange = (e) => {
    setTitle(e.target.value);
  };

  const handleContentChange = (e) => {
    setContent(e.target.value);
  };

  const handleSaveClick = () => {
    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    if (!trimmedTitle || !trimmedContent) {
      setError('Title and content cannot be empty');
      return;
    }
    
    setError('');
    onSave({ title: trimmedTitle, content: trimmedContent });
    
    // Clear the form only if we are creating a new note
    if (!note) {
      setTitle('');
      setContent('');
    }
  };

  return (
    <div className="note-composer">
      {error && <div className="note-error">{error}</div>}
      <input 
        type="text" 
        placeholder="Note Title" 
        className="note-title-input" 
        value={title}
        onChange={handleTitleChange}
      />
      <textarea 
        placeholder="Write your note here..." 
        className="note-body-input"
        value={content}
        onChange={handleContentChange}
      ></textarea>
      <div className="composer-actions">
        {onCancel && (
          <button className="btn-secondary" onClick={onCancel} style={{ marginRight: '1rem' }}>
            <X size={16} /> Cancel
          </button>
        )}
        <button className="btn-primary" onClick={handleSaveClick}>
          <Save size={16} /> {note ? 'Update Note' : 'Save Note'}
        </button>
      </div>
    </div>
  );
};

export default NoteEditor;
