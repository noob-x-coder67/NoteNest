const Navbar = () => {
  return (
    <div>
      <nav className="bg-cyan-700 p-5 flex justify-between items-center">
        <span className="text-white text-2xl font-bold">NoteNest</span>
        <div className="flex gap-5 ">
          <a href="#" className="text-xl text-white font-semibold">
            Notes
          </a>
          <a href="#" className="text-xl text-white font-semibold">
            Tasks
          </a>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
