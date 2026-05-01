import { useParams, useNavigate } from "react-router-dom";
import CategoryBadge from "../components/CategoryBadge";
import { ArrowLeft } from "lucide-react";
import { useNotes } from "../Context/useNotes";

const NoteDetail = () => {

  const { notes } = useNotes();

  const { id } = useParams();
  const navigate = useNavigate();
  const note = notes.find((n) => n.id === Number(id));

  if (!note) return <p className="p-8 text-slate-500">Note not found.</p>;

  return (
    <div className="min-h-screen bg-slate-50 p-8 max-w-screen mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors text-sm mb-6"
      >
        <ArrowLeft size={16} />
        Back
      </button>

      <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
        <div className="flex justify-between items-center mb-6">
          <CategoryBadge category={note.category} />
          <span className="text-sm text-slate-400">{note.date}</span>
        </div>
        <h1 className="text-3xl font-bold text-slate-800 mb-4">{note.title}</h1>
        <div className="h-px bg-slate-100 mb-4" />
        <p className="text-slate-600 leading-relaxed">{note.content}</p>
      </div>
    </div>
  );
};

export default NoteDetail;
