import { Routes, Route } from 'react-router-dom'
import { useState } from 'react';
import Home from './Pages/Home'
import Notes from './Pages/Notes'
import Tasks from './Pages/Tasks'
import Navbar from './components/Navbar';
import NoteDetail from './Pages/NoteDetail'


const App = () => {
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
    setNotes(notes.filter((note) => note.id !== id));
  };

  const handleAddNote = (newNote) => {
    setNotes([newNote, ...notes]);
  };

  
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home notes={notes} handleAddNote={handleAddNote} handleDelete={handleDelete} />} />
        <Route path = '/notes' element={<Notes notes={notes} />} />
        <Route path='/tasks' element={<Tasks />} />
        <Route path = '/notes/:id' element = {<NoteDetail notes = {notes} />} />
      </Routes>

    </div>
  );
}

export default App