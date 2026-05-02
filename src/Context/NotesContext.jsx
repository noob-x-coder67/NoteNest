/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useEffect } from "react";
// exported as named export so other files can import it
export const NotesContext = createContext();

const API = "http://localhost:3000/api/notes";

export const NoteProvider = ({ children }) => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(API)
      .then((res) => res.json())
      .then((data) => {
        setNotes(data);
        setLoading(false);
      });
  }, []);

  const handleAdd = async (newNote) => {
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newNote),
    });
    const saved = await res.json();
    setNotes([saved, ...notes]);
  };

  const handleEdit = async (id, updatedNote) => {
    const res = await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedNote),
    });
    const updated = await res.json();
    setNotes(notes.map((note) => (note.id === id ? updated : note)));
  };

  const handleDelete = async (id) => {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    setNotes(notes.filter((note) => note.id !== id));
  };

  return (
    <NotesContext.Provider value={{ notes, loading, handleAdd, handleDelete, handleEdit }}>
      {children}
    </NotesContext.Provider>
  );
};
