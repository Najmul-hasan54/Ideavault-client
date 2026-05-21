import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import api from "../api/api";

import useAuth from "../hooks/useAuth";

import { toast } from "react-toastify";

export default function IdeaDetails() {

  const { id } = useParams();

  const { user } = useAuth();

  const [idea, setIdea] = useState(null);

  const [comments, setComments] = useState([]);

  const [commentText, setCommentText] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    fetchIdea();

    fetchComments();
  }, []);

  const fetchIdea = async () => {

    try {

      const res = await api.get(
        `/ideas/${id}`
      );

      setIdea(res.data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }
  };

  const fetchComments = async () => {

    try {

      const res = await api.get(
        `/comments/${id}`
      );

      setComments(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  const handleComment = async (e) => {

    e.preventDefault();

    try {

      await api.post("/comments", {
        ideaId: id,

        userName: user.name,

        userEmail: user.email,

        text: commentText,
      });

      toast.success("Comment Added");

      setCommentText("");

      fetchComments();

    } catch (error) {

      toast.error("Failed");

    }
  };

  const handleDeleteComment = async (
    commentId
  ) => {

    try {

      await api.delete(
        `/comments/${commentId}`
      );

      toast.success("Comment Deleted");

      fetchComments();

    } catch (error) {

      toast.error("Delete Failed");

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
    <div className="max-w-6xl mx-auto py-16 px-5">

      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden">

        <img
          src={idea.image}
          alt=""
          className="w-full h-[400px] object-cover"
        />

        <div className="p-8">

          <h1 className="text-5xl font-bold mb-6">
            {idea.title}
          </h1>

          <p className="text-lg mb-5">
            {idea.shortDescription}
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-10">

            <div>
              <h3 className="font-bold text-xl">
                Category
              </h3>

              <p>{idea.category}</p>
            </div>

            <div>
              <h3 className="font-bold text-xl">
                Budget
              </h3>

              <p>{idea.budget}</p>
            </div>

            <div>
              <h3 className="font-bold text-xl">
                Audience
              </h3>

              <p>{idea.audience}</p>
            </div>

            <div>
              <h3 className="font-bold text-xl">
                Tags
              </h3>

              <p>{idea.tags}</p>
            </div>

          </div>

          <div className="mb-10">

            <h3 className="text-2xl font-bold mb-3">
              Problem Statement
            </h3>

            <p className="mb-6">
              {idea.problem}
            </p>

            <h3 className="text-2xl font-bold mb-3">
              Proposed Solution
            </h3>

            <p className="mb-6">
              {idea.solution}
            </p>

            <h3 className="text-2xl font-bold mb-3">
              Description
            </h3>

            <p>{idea.description}</p>

          </div>

          {/* COMMENT FORM */}
          <div className="mb-10">

            <h2 className="text-3xl font-bold mb-5">
              Comments
            </h2>

            <form
              onSubmit={handleComment}
              className="flex gap-3"
            >

              <input
                type="text"
                placeholder="Write comment..."
                value={commentText}
                onChange={(e) =>
                  setCommentText(
                    e.target.value
                  )
                }
                className="border p-3 rounded-lg w-full"
                required
              />

              <button className="bg-cyan-500 text-white px-6 rounded-lg">
                Post
              </button>

            </form>

          </div>

          {/* COMMENTS */}
          <div className="space-y-5">

            {comments.map((comment) => (

              <div
                key={comment._id}
                className="bg-gray-100 dark:bg-slate-700 p-5 rounded-xl"
              >

                <div className="flex justify-between items-center mb-3">

                  <h4 className="font-bold">
                    {comment.userName}
                  </h4>

                  {user.email ===
                    comment.userEmail && (
                    <button
                      onClick={() =>
                        handleDeleteComment(
                          comment._id
                        )
                      }
                      className="bg-red-500 text-white px-4 py-1 rounded"
                    >
                      Delete
                    </button>
                  )}

                </div>

                <p>{comment.text}</p>

              </div>
            ))}

          </div>

        </div>

      </div>

    </div>
  );
}