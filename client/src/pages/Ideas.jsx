import { useEffect, useState } from "react";

import api from "../api/axios";

import { Link } from "react-router-dom";

export default function Ideas() {
  const [ideas, setIdeas] = useState([]);

  const [filteredIdeas, setFilteredIdeas] =
    useState([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchIdeas();
  }, []);

  useEffect(() => {
    handleSearch();
  }, [search, ideas]);

  const fetchIdeas = async () => {
    try {
      const res = await api.get("/ideas");

      setIdeas(res.data);

      setFilteredIdeas(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    const filtered = ideas.filter((idea) =>
      idea.title
        .toLowerCase()
        .includes(search.toLowerCase())
    );

    setFilteredIdeas(filtered);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="w-16 h-16 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-10 px-5">

      {/* TITLE */}
      <h2 className="text-4xl font-bold mb-8 text-center">
        All Startup Ideas
      </h2>

      {/* SEARCH */}
      <div className="mb-10 flex justify-center">
        <input
          type="text"
          placeholder="Search ideas..."
          className="border p-3 rounded-xl w-full md:w-[400px]"
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />
      </div>

      {/* CARDS */}
      <div className="grid md:grid-cols-3 gap-6">
        {filteredIdeas.map((idea) => (
          <div
            key={idea._id}
            className="bg-white rounded-xl shadow-lg overflow-hidden"
          >
            <img
              src={idea.imageURL}
              alt=""
              className="h-52 w-full object-cover"
            />

            <div className="p-5">
              <h3 className="text-2xl font-bold mb-2">
                {idea.title}
              </h3>

              <p className="text-gray-600 mb-3">
                {idea.shortDescription}
              </p>

              <p className="mb-4">
                Category: {idea.category}
              </p>

              <Link
                to={`/ideas/${idea._id}`}
                className="bg-cyan-500 text-white px-5 py-2 rounded"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}