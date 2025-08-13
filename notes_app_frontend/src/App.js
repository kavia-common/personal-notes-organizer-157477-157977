import React, { useState, useEffect } from 'react';
import { Box, ThemeProvider, createTheme, CssBaseline, Fab } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import Sidebar from './components/Sidebar';
import NoteEditor from './components/NoteEditor';
import './App.css';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#424242',
    },
    accent: {
      main: '#ffab00',
    },
    background: {
      default: '#ffffff',
    },
  },
});

function App() {
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem('notes');
    return savedNotes ? JSON.parse(savedNotes) : [];
  });
  const [selectedNoteId, setSelectedNoteId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Save notes to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  // Create new note
  const handleCreateNote = () => {
    const newNote = {
      id: Date.now(),
      title: '',
      content: '',
      tags: [],
      createdAt: new Date().toISOString(),
    };
    setNotes([newNote, ...notes]);
    setSelectedNoteId(newNote.id);
  };

  // Update note
  const handleNoteChange = (updatedNote) => {
    const updatedNotes = notes.map(note =>
      note.id === updatedNote.id ? updatedNote : note
    );
    setNotes(updatedNotes);
  };

  // Delete note
  const handleDeleteNote = (noteId) => {
    const updatedNotes = notes.filter(note => note.id !== noteId);
    setNotes(updatedNotes);
    if (selectedNoteId === noteId) {
      setSelectedNoteId(updatedNotes[0]?.id || null);
    }
  };

  // Filter notes based on search term
  const filteredNotes = notes.filter(note =>
    note.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.content?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const selectedNote = notes.find(note => note.id === selectedNoteId);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', height: '100vh' }}>
        <Sidebar
          notes={filteredNotes}
          onNoteSelect={setSelectedNoteId}
          selectedNoteId={selectedNoteId}
          onSearch={setSearchTerm}
          onDeleteNote={handleDeleteNote}
          searchTerm={searchTerm}
        />
        <Box sx={{ flex: 1, position: 'relative' }}>
          {selectedNote && (
            <NoteEditor
              note={selectedNote}
              onNoteChange={handleNoteChange}
            />
          )}
          <Fab
            color="primary"
            aria-label="add"
            onClick={handleCreateNote}
            sx={{
              position: 'absolute',
              bottom: 16,
              right: 16,
            }}
          >
            <AddIcon />
          </Fab>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
