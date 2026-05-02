import CategoryBadge from "./CategoryBadge";
import { Trash2, Pencil } from "lucide-react";

const NoteCard = (props) => {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-all border border-slate-200 flex flex-col justify-between mt-5">
      <div>
        <div className="flex justify-between items-center mb-3">
          <CategoryBadge category={props.category} />
          <span className="text-xs text-slate-400">{props.date}</span>
        </div>
        <h3 className="text-slate-800 font-semibold text-base mb-1">
          {props.title}
        </h3>
        <p className="text-slate-500 text-sm leading-relaxed">
          {props.content}
        </p>
      </div>
      {/* Edit button */}
      <div className="flex  gap-5 mt-4">
        <button
          onClick={() => props.onEdit(props.id)}
          className="flex gap-1.5 text-xs text-indigo-400 hover:text-indigo-600 transition-colors"
        >
          <Pencil size={13} />
          Edit
        </button>
        <button
          onClick={() => {
            props.onDelete(props.id);
          }}
          className="flex gap-1.5 text-xs text-red-400 hover:text-red-600 transition-colors w-fit "
        >
          <Trash2 size={13} />
          Delete
        </button>
      </div>
    </div>
  );
};

export default NoteCard;
