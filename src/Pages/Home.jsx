import React from "react";
import NoteCard from "../components/NoteCard";
import NoteForm from "../components/NoteForm";
import { useNotes } from "../Context/useNotes";

const Home = () => {
  const { notes, handleAddNote, handleDelete, loading } = useNotes();
  if (loading) return <p className="p-8 text-slate-400">Loading...</p>;

  return (
    <div className="min-h-screen bg-slate-50 p-8 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">My Notes</h1>
        <p className="text-slate-500 text-sm mt-1">
          Capture your thoughts, tasks and ideas
        </p>
      </div>

      <NoteForm onAdd={handleAddNote} />

      {notes.length === 0 ? (
        <div className="text-center py-16 text-slate-400">
          <p className="text-lg">No notes yet</p>
          <p className="text-sm mt-1">Add your first note above</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {notes.map((note) => (
            <NoteCard
              key={note.id}
              id={note.id}
              title={note.title}
              content={note.content}
              category={note.category}
              date={note.date}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
