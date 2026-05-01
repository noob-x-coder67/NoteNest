import { Link } from "react-router-dom";
import CategoryBadge from "../components/CategoryBadge";
import { ChevronRight } from "lucide-react";
import { useNotes } from "../Context/useNotes";


const Notes = () => {
  const { notes} = useNotes();
  return (
    <div className="min-h-screen bg-slate-50 p-8 max-w-screen mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">All Notes</h1>
        <p className="text-slate-500 text-sm mt-1">
          {notes.length} notes total
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {notes.map((note, index) => (
          <Link to={`/notes/${note.id}`} key={note.id}>
            <div
              className={`flex justify-between items-center p-4 hover:bg-slate-50 transition-colors cursor-pointer ${index !== notes.length - 1 ? "border-b border-slate-100" : ""}`}
            >
              <div className="flex items-center gap-4">
                <CategoryBadge category={note.category} />
                <div>
                  <p className="text-slate-800 font-medium text-sm">
                    {note.title}
                  </p>
                  <p className="text-slate-400 text-xs mt-0.5">
                    {note.content}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-400">{note.date}</span>
                <ChevronRight size={16} className="text-slate-300" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Notes;
