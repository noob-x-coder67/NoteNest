import { Link } from "react-router-dom";
import {FileText} from 'lucide-react'

const Navbar = () => {
  return (
    <div>
      <nav className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center sticky top-0 z-10">
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <FileText size={18} className="text-white" />
          </div>
          <span className="text-slate-800 text-xl font-bold">NoteNest</span>
        </Link>

        <div className="flex items-center gap-6 ">
          <Link
            to="/notes"
            className=" text-slate-500 hover:text-indigo-600 font-medium transition-colors text-md"
          >
            Notes
          </Link>
          <Link
            to="/tasks"
            className=" text-slate-500 hover:text-indigo-600 font-medium transition-colors text-md"
          >
            Tasks
          </Link>
          <Link
            to="/"
            className=" bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-4 py-2 rounded-lg transition-colors text-md"
          >
            + New Note
          </Link>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
