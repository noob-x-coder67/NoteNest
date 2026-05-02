import NoteCard from "../components/NoteCard";
import NoteForm from "../components/NoteForm";
import { useNotes } from "../Context/useNotes";
import { useState, useMemo } from "react";

const Home = () => {
  const { notes, handleAddNote, handleDelete, loading, handleEdit } = useNotes();
  const [editNote, setEditNote] = useState(null)
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  
  const startEdit = (id) => {
    const note = notes.find(n => n.id === id)
    setEditNote(note)
  }
  const cancelEdit = () => {
    setEditNote(null)
  }

  const submitEdit = (id, updatedNote) => {
    handleEdit(id, updatedNote)
    setEditNote(null)
  }

  const filteredNotes = useMemo(() => {
    return notes.filter((note) => {
      const matchesSearch = note.title
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesCategory =
        filterCategory === "All" || note.category === filterCategory;
      return matchesSearch && matchesCategory;
    });
  }, [notes, search, filterCategory]);

  if (loading) return <p className="p-8 text-slate-400">Loading...</p>;

  return (
    <div className="min-h-screen bg-slate-50 p-8 max-w-6xl mx-auto">
      {/* Header row — title left, search + filter right */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">My Notes</h1>
          <p className="text-slate-500 text-sm mt-1">
            Capture your thoughts, tasks and ideas
          </p>
        </div>
        <div className="flex gap-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes..."
            className="px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-52"
          />
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="All">All</option>
            <option value="Work">Work</option>
            <option value="Personal">Personal</option>
            <option value="Study">Study</option>
          </select>
        </div>
      </div>

      <NoteForm
        key={editNote?.id || "new"}
        onAdd={handleAddNote}
        onEdit={submitEdit}
        editNote={editNote}
        onCancelEdit={cancelEdit}
      />

      {notes.length === 0 ? (
        <div className="text-center py-16 text-slate-400">
          <p className="text-lg">No notes yet</p>
          <p className="text-sm mt-1">Add your first note above</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {filteredNotes.map((note) => (
            <NoteCard
              key={note.id}
              id={note.id}
              title={note.title}
              content={note.content}
              category={note.category}
              date={note.date}
              onDelete={handleDelete}
              onEdit={startEdit}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
