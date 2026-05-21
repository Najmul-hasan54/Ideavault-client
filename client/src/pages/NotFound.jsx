import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center">
      <h1 className="text-8xl font-bold text-cyan-500">
        404
      </h1>

      <p className="text-2xl mt-4 mb-6">
        Page Not Found
      </p>

      <Link
        to="/"
        className="bg-cyan-500 text-white px-6 py-3 rounded-xl"
      >
        Go Home
      </Link>
    </div>
  );
}