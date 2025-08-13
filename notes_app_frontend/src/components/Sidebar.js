import React from 'react';
import { List, ListItem, ListItemText, ListItemIcon, IconButton, TextField, Box } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';

const Sidebar = ({ notes, onNoteSelect, selectedNoteId, onSearch, onDeleteNote, searchTerm }) => {
  return (
    <Box sx={{ 
      width: '300px', 
      borderRight: '1px solid #e0e0e0',
      height: '100vh',
      overflowY: 'auto',
      bgcolor: '#f5f5f5'
    }}>
      <Box sx={{ p: 2, borderBottom: '1px solid #e0e0e0' }}>
        <TextField
          fullWidth
          placeholder="Search notes..."
          value={searchTerm}
          onChange={(e) => onSearch(e.target.value)}
          InputProps={{
            startAdornment: <SearchIcon color="action" sx={{ mr: 1 }} />
          }}
          size="small"
        />
      </Box>
      <List>
        {notes.map((note) => (
          <ListItem
            key={note.id}
            selected={selectedNoteId === note.id}
            onClick={() => onNoteSelect(note.id)}
            secondaryAction={
              <IconButton edge="end" onClick={(e) => {
                e.stopPropagation();
                onDeleteNote(note.id);
              }}>
                <DeleteIcon />
              </IconButton>
            }
            sx={{
              cursor: 'pointer',
              '&:hover': { bgcolor: 'rgba(0, 0, 0, 0.04)' },
              '&.Mui-selected': { bgcolor: 'primary.light' }
            }}
          >
            <ListItemText
              primary={note.title || 'Untitled'}
              secondary={note.tags?.join(', ')}
              primaryTypographyProps={{
                sx: { 
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }
              }}
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );
};

export default Sidebar;
