import { useState } from "react";

import { toast } from "react-toastify";

import api from "../api/api";

import useAuth from "../hooks/useAuth";

export default function AddIdea() {

  const { user } = useAuth();

  const [form, setForm] = useState({
    title: "",
    shortDescription: "",
    description: "",
    category: "",
    tags: "",
    image: "",
    budget: "",
    audience: "",
    problem: "",
    solution: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await api.post("/ideas", {
        ...form,

        userEmail: user.email,

        userName: user.name,
      });

      toast.success("Idea Added");

    } catch (error) {

      toast.error("Failed");

    }
  };

  return (
    <div className="max-w-4xl mx-auto py-16 px-5">

      <h2 className="text-4xl font-bold mb-10 text-center">
        Add Startup Idea
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid md:grid-cols-2 gap-5"
      >

        <input
          type="text"
          name="title"
          placeholder="Idea Title"
          onChange={handleChange}
          className="border p-3 rounded-lg"
          required
        />

        <input
          type="text"
          name="shortDescription"
          placeholder="Short Description"
          onChange={handleChange}
          className="border p-3 rounded-lg"
          required
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          onChange={handleChange}
          className="border p-3 rounded-lg"
          required
        />

        <input
          type="text"
          name="tags"
          placeholder="Tags"
          onChange={handleChange}
          className="border p-3 rounded-lg"
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          onChange={handleChange}
          className="border p-3 rounded-lg"
        />

        <input
          type="text"
          name="budget"
          placeholder="Budget"
          onChange={handleChange}
          className="border p-3 rounded-lg"
        />

        <input
          type="text"
          name="audience"
          placeholder="Target Audience"
          onChange={handleChange}
          className="border p-3 rounded-lg"
        />

        <textarea
          name="problem"
          placeholder="Problem Statement"
          onChange={handleChange}
          className="border p-3 rounded-lg"
        />

        <textarea
          name="solution"
          placeholder="Proposed Solution"
          onChange={handleChange}
          className="border p-3 rounded-lg"
        />

        <textarea
          name="description"
          placeholder="Detailed Description"
          onChange={handleChange}
          className="border p-3 rounded-lg md:col-span-2"
        />

        <button className="bg-cyan-500 text-white py-3 rounded-lg font-bold md:col-span-2">
          Add Idea
        </button>

      </form>

    </div>
  );
}