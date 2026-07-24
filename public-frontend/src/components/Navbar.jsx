import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-white shadow">
      <div className=" flex justify-between items-center px-6 py-4">
        <Link to="/" className="text-2xl font-bold text-blue-600">
          CMS Assignment
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
