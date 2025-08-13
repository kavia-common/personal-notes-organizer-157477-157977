import React, { useState, useEffect } from 'react';
import { Box, TextField, Chip, IconButton } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

const NoteEditor = ({ note, onNoteChange }) => {
  const [newTag, setNewTag] = useState('');

  // Update note content
  const handleContentChange = (content) => {
    onNoteChange({ ...note, content });
  };

  // Update note title
  const handleTitleChange = (event) => {
    onNoteChange({ ...note, title: event.target.value });
  };

  // Add new tag
  const handleAddTag = () => {
    if (newTag.trim() && !note.tags.includes(newTag.trim())) {
      const updatedTags = [...note.tags, newTag.trim()];
      onNoteChange({ ...note, tags: updatedTags });
      setNewTag('');
    }
  };

  // Remove tag
  const handleDeleteTag = (tagToDelete) => {
    const updatedTags = note.tags.filter(tag => tag !== tagToDelete);
    onNoteChange({ ...note, tags: updatedTags });
  };

  if (!note) return null;

  return (
    <Box sx={{ p: 3, height: '100vh', overflowY: 'auto' }}>
      <TextField
        fullWidth
        placeholder="Note title"
        value={note.title || ''}
        onChange={handleTitleChange}
        variant="standard"
        sx={{ mb: 2 }}
      />
      
      <Box sx={{ mb: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
        {note.tags.map((tag) => (
          <Chip
            key={tag}
            label={tag}
            onDelete={() => handleDeleteTag(tag)}
            color="primary"
            variant="outlined"
          />
        ))}
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <TextField
            placeholder="Add tag"
            value={newTag}
            onChange={(e) => setNewTag(e.target.value)}
            size="small"
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                handleAddTag();
              }
            }}
          />
          <IconButton onClick={handleAddTag}>
            <AddIcon />
          </IconButton>
        </Box>
      </Box>

      <ReactQuill
        value={note.content || ''}
        onChange={handleContentChange}
        style={{ height: 'calc(100vh - 200px)' }}
      />
    </Box>
  );
};

export default NoteEditor;
