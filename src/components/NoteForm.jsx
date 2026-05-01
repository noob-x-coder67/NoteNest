import { useState } from "react";

const NoteForm = (props) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Work");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !content) return;
    
    const newNote = {
      id: Date.now(),
      title,
      content,
      category,
      date: new Date().toLocaleDateString('en-US',
        {month: 'long', day:'numeric', year: 'numeric'})
    }

    props.onAdd(newNote)


    setTitle('')
    setContent('')
    setCategory('Work')
  }



  return (
    <div>
      <h2 className="text-slate-800 text-lg font-semibold mb-4">
        Add New Note
      </h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Note Title..."
          className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <textarea
          name="content"
          id=""
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Note Content..."
          className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
        ></textarea>
        <div className="flex items-center gap-3">
          <select
            className="w-full px-4 py-2 border border-gray-500 rounded mt-2"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-4 py-2.5 border border-slate-300 rounded-lg text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="Work">Work</option>
            <option value="Personal">Personal</option>
            <option value="Study">Study</option>
          </select>
          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors"
          >
            Add Note
          </button>
        </div>
      </form>
    </div>
  );
};

export default NoteForm;
