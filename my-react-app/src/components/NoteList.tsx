'use client'
import { useState } from 'react'
import type { Note } from '../types/note'

interface NoteListProps {
  notes: Note[]
  onDelete: (id: string) => Promise<void> | void
  onEdit: (id: string, updatedNote: Note) => Promise<void> | void
}

export default function NoteList({ notes, onDelete, onEdit }: NoteListProps) {
  const [editId, setEditId] = useState<string | null>(null)
  const [editTitle, setEditTitle] = useState('')
  const [editContent, setEditContent] = useState('')

  const handleEdit = (note: Note) => {
    setEditId(note._id)
    setEditTitle(note.title)
    setEditContent(note.content)
  }

  const handleUpdate = (note: Note) => {
    const updatedNote: Note = {
      _id: note._id,
      title: editTitle,
      content: editContent,
    }
    onEdit(note._id, updatedNote)
    setEditId(null)
  }

  return (
    <div>
      {notes.map((note) => (
        <div
          key={note._id}
          style={{
            background: '#f9fafb',
            padding: '1.2rem',
            borderRadius: '10px',
            marginBottom: '1rem',
            boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
          }}
          onMouseEnter={(e) =>
            ((e.currentTarget.style.transform = 'translateY(-2px)'),
            (e.currentTarget.style.boxShadow = '0 6px 14px rgba(0,0,0,0.15)'))
          }
          onMouseLeave={(e) =>
            ((e.currentTarget.style.transform = 'translateY(0)'),
            (e.currentTarget.style.boxShadow = '0 4px 10px rgba(0,0,0,0.1)'))
          }
        >
          {editId === note._id ? (
            <>
              <input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                style={{
                  width: '100%',
                  marginBottom: '0.5rem',
                  padding: '0.6rem',
                  borderRadius: '6px',
                  border: '1px solid #d1d5db',
                }}
              />
              <textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                style={{
                  width: '100%',
                  marginBottom: '0.5rem',
                  padding: '0.6rem',
                  borderRadius: '6px',
                  border: '1px solid #d1d5db',
                  minHeight: '80px',
                }}
              />
              <button
                onClick={() => handleUpdate(note)}
                style={{
                  backgroundColor: '#10b981',
                  color: 'white',
                  border: 'none',
                  padding: '0.6rem 1.2rem',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s ease',
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = '#059669')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = '#10b981')
                }
              >
                💾 Save
              </button>
            </>
          ) : (
            <>
              <h3 style={{ color: '#111827', marginBottom: '0.3rem' }}>
                {note.title}
              </h3>
              <p style={{ color: '#374151', marginBottom: '0.8rem' }}>
                {note.content}
              </p>

              {/* ✏️ Edit Button */}
              <button
                onClick={() => handleEdit(note)}
                style={{
                  backgroundColor: '#3b82f6',
                  color: 'white',
                  border: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  marginRight: '0.5rem',
                  transition: 'background-color 0.2s ease',
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = '#2563eb')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = '#3b82f6')
                }
              >
                ✏️ Edit
              </button>

              {/* 🗑️ Delete Button */}
              <button
                onClick={() => onDelete(note._id)}
                style={{
                  backgroundColor: '#ef4444',
                  color: 'white',
                  border: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s ease',
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = '#dc2626')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = '#ef4444')
                }
              >
                🗑️ Delete
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  )
}
