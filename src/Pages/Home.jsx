import React from "react";
import NoteCard from "../components/NoteCard";
import { useState } from "react";
import NoteForm from "../components/NoteForm";

const Home = () => {
  const [notes, setNotes] = useState([
    {
      id: 1,
      title: "Design Thumbnail",
      content: "Call the client and confirm",
      category: "Work",
      date: "May 19, 2026",
    },
    {
      id: 2,
      title: "Book to Read",
      content: "Start reading Atomic Habits",
      category: "Personal",
      date: "April 27, 2026",
    },
    {
      id: 3,
      title: "React Revision",
      content: "Revise hooks before the exam",
      category: "Study",
      date: "April 26, 2026",
    },
  ]);

  const handleDelete = (id) => {
    setNotes(notes.filter((note)=> note.id !== id))
  }

  const handleAddNote = (newNote) => {
    setNotes([newNote, ...notes])
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">My Notes</h1>
      <NoteForm onAdd={handleAddNote} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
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
    </div>
  );
};

export default Home;
