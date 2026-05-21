import { useEffect, useState } from "react";

import api from "../api/api";

import useAuth from "../hooks/useAuth";

import { toast } from "react-toastify";

export default function MyIdeas() {

  const { user } = useAuth();

  const [ideas, setIdeas] = useState([]);

  const [loading, setLoading] =
    useState(true);

  const [editingIdea, setEditingIdea] =
    useState(null);

  useEffect(() => {
    fetchIdeas();
  }, []);

  const fetchIdeas = async () => {

    try {

      const res = await api.get(
        `/my-ideas/${user.email}`
      );

      setIdeas(res.data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }
  };

  const handleDelete = async (id) => {

    const confirmDelete = confirm(
      "Delete this idea?"
    );

    if (!confirmDelete) return;

    try {

      await api.delete(`/ideas/${id}`);

      toast.success("Idea Deleted");

      fetchIdeas();

    } catch (error) {

      toast.error("Delete Failed");

    }
  };

  const handleUpdate = async (e) => {

    e.preventDefault();

    try {

      await api.put(
        `/ideas/${editingIdea._id}`,
        editingIdea
      );

      toast.success("Idea Updated");

      setEditingIdea(null);

      fetchIdeas();

    } catch (error) {

      toast.error("Update Failed");

    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="w-16 h-16 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-16 px-5">

      <h2 className="text-4xl font-bold mb-10 text-center">
        My Ideas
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

              <p className="mb-3">
                {idea.shortDescription}
              </p>

              <p className="mb-5">
                Category: {idea.category}
              </p>

              <div className="flex gap-3">

                <button
                  onClick={() =>
                    setEditingIdea(idea)
                  }
                  className="bg-cyan-500 text-white px-5 py-2 rounded-lg"
                >
                  Update
                </button>

                <button
                  onClick={() =>
                    handleDelete(idea._id)
                  }
                  className="bg-red-500 text-white px-5 py-2 rounded-lg"
                >
                  Delete
                </button>

              </div>

            </div>

          </div>
        ))}

      </div>

      {/* MODAL */}
      {editingIdea && (

        <div className="fixed inset-0 bg-black/50 flex justify-center items-center p-5">

          <form
            onSubmit={handleUpdate}
            className="bg-white dark:bg-slate-800 p-8 rounded-2xl w-full max-w-lg"
          >

            <h2 className="text-3xl font-bold mb-6">
              Update Idea
            </h2>

            <input
              type="text"
              value={editingIdea.title}
              onChange={(e) =>
                setEditingIdea({
                  ...editingIdea,
                  title: e.target.value,
                })
              }
              className="w-full border p-3 rounded-lg mb-4"
            />

            <textarea
              value={
                editingIdea.shortDescription
              }
              onChange={(e) =>
                setEditingIdea({
                  ...editingIdea,
                  shortDescription:
                    e.target.value,
                })
              }
              className="w-full border p-3 rounded-lg mb-6"
            />

            <div className="flex gap-3">

              <button className="bg-cyan-500 text-white px-5 py-3 rounded-lg">
                Save
              </button>

              <button
                type="button"
                onClick={() =>
                  setEditingIdea(null)
                }
                className="bg-gray-500 text-white px-5 py-3 rounded-lg"
              >
                Cancel
              </button>

            </div>

          </form>

        </div>
      )}

    </div>
  );
}