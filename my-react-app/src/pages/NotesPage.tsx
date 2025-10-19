import React, { useEffect, useState } from "react";
import NoteForm from "../components/Notefrom";
import NoteList from "../components/NoteList";
import type { Note } from "../types/note";

const NotesPage: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchNotes = async () => {
    setLoading(true);
    const res = await fetch("http://localhost:5000/api/notes");
    const data = await res.json();
    setNotes(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const addNote = async (note: Omit<Note, "_id">) => {
    const res = await fetch("http://localhost:5000/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(note),
    });
    if (res.ok) fetchNotes();
  };

  const deleteNote = async (id: string) => {
    await fetch(`http://localhost:5000/api/notes/${id}`, { method: "DELETE" });
    fetchNotes();
  };

  const editNote = async (id: string, updatedNote: Note) => {
    await fetch(`http://localhost:5000/api/notes/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedNote),
    });
    fetchNotes();
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <NoteForm onAdd={addNote} />
      {loading ? (
        <p className="text-center text-gray-500 mt-4 animate-pulse">
          Loading notes...
        </p>
      ) : (
        <NoteList notes={notes} onDelete={deleteNote} onEdit={editNote} />
      )}
    </div>
  );
};

export default NotesPage;
