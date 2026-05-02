import { useState } from "react";

const NoteForm = ({ onAdd, onEdit, editNote, onCancelEdit }) => {
  const [title, setTitle] = useState(editNote?.title || "");
  const [content, setContent] = useState(editNote?.content || "");
  const [category, setCategory] = useState(editNote?.category || "Work");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !content) return;

    if (editNote) {
      onEdit(editNote.id, { title, content, category });
    } else {
      onAdd({
        title,
        content,
        category,
        date: new Date().toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
        }),
      });
    }

    setTitle("");
    setContent("");
    setCategory("Work");
  };

  return (
    <div>
      <h2 className="text-slate-800 text-lg font-semibold mb-4">
        {editNote ? "Edit Note" : "Add New Note"}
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
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Note Content..."
          className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
        />
        <div className="flex items-center gap-3">
          <select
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
            {editNote ? "Save Changes" : "Add Note"}
          </button>

          {editNote && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="text-sm text-slate-500 hover:text-slate-700 px-4 py-2.5 transition-colors"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default NoteForm;
