import { Link } from "react-router-dom";

import useAuth from "../hooks/useTheme";
import useTheme from "../hooks/useTheme";

export default function Navbar() {
  const { user, setUser } = useAuth();

  const { dark, setDark } = useTheme();

  const handleLogout = () => {
    localStorage.removeItem("user");

    localStorage.removeItem("token");

    setUser(null);
  };

  return (
    <nav className="bg-black text-white px-6 md:px-10 py-4 flex justify-between items-center">

      <Link to="/">
        <h1 className="text-3xl font-bold text-cyan-400">
          IdeaVault
        </h1>
      </Link>

      <div className="flex items-center gap-5 text-sm md:text-base">

        <Link to="/">Home</Link>

        <Link to="/ideas">Ideas</Link>

        {user && (
          <>
            <Link to="/add-idea">
              Add Idea
            </Link>

            <Link to="/my-ideas">
              My Ideas
            </Link>

            <Link to="/my-interactions">
              My Interactions
            </Link>
          </>
        )}

        {/* THEME BUTTON */}
        <button
          onClick={() => setDark(!dark)}
          className="bg-cyan-500 px-4 py-2 rounded-lg"
        >
          {dark ? "Light" : "Dark"}
        </button>

        {!user && (
          <>
            <Link
              to="/login"
              className="bg-cyan-500 px-4 py-2 rounded-lg"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="bg-white text-black px-4 py-2 rounded-lg"
            >
              Register
            </Link>
          </>
        )}

        {user && (
          <div className="flex items-center gap-3">

            <span className="text-cyan-400 font-semibold">
              {user.name}
            </span>

            <button
              onClick={handleLogout}
              className="bg-red-500 px-4 py-2 rounded-lg"
            >
              Logout
            </button>

          </div>
        )}

      </div>
    </nav>
  );
}