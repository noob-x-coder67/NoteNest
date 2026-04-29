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
      <h2 className="text-gray-700 text-xl font-bold">Add New Note</h2>
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 mt-4 shadow-sm border border-gray-200">
        <label className="block text-gray-700 text-sm font-medium mb-2 mt-4">
          Title
        </label>
        <input
          type="text"
          value={title}
          onChange={(e)=> setTitle(e.target.value)}
          className="w-full px-4 py-2 border border-gray-500 rounded"
        />
        <label className="block text-gray-700 text-sm font-medium mb-2 mt-4">
          Content
        </label>

        <textarea
          name="content"
          id=""
          value={content}
          onChange={(e)=>setContent(e.target.value)}
          className="w-full px-4 py-2 border border-gray-500 rounded mt-2"
        ></textarea>
        <select className="w-full px-4 py-2 border border-gray-500 rounded mt-2" value={category} onChange={(e)=>setCategory(e.target.value)}>
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
          <option value="Study">Study</option>
        </select>
        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-4">
          Add Note
        </button>
      </form>
    </div>
  );
};

export default NoteForm;
