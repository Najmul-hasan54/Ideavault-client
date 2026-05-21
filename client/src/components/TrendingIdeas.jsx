import { useEffect, useState } from "react";

import api from "../api/api";

import { Link } from "react-router-dom";

export default function TrendingIdeas() {

  const [ideas, setIdeas] = useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    fetchIdeas();
  }, []);

  const fetchIdeas = async () => {

    try {

      const res = await api.get("/ideas");

      setIdeas(res.data.slice(0, 6));

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="w-14 h-14 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto py-20 px-5">

      <h2 className="text-4xl font-bold text-center mb-12">
        Trending Ideas
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        {ideas.map((idea) => (

          <div
            key={idea._id}
            className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg overflow-hidden"
          >

            <img
              src={idea.image}
              alt=""
              className="h-52 w-full object-cover"
            />

            <div className="p-5">

              <h3 className="text-2xl font-bold mb-3">
                {idea.title}
              </h3>

              <p className="mb-4 text-gray-600 dark:text-gray-300">
                {idea.shortDescription}
              </p>

              <p className="mb-5">
                Category: {idea.category}
              </p>

              <Link
                to={`/ideas/${idea._id}`}
                className="bg-cyan-500 text-white px-5 py-2 rounded-lg"
              >
                View Details
              </Link>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}