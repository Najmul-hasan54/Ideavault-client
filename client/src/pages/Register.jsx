import { useState } from "react";

import { useNavigate, Link } from "react-router-dom";

import { toast } from "react-toastify";

import api from "../api/api";

export default function Register() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    photo: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password.length < 6) {
      return toast.error(
        "Password minimum 6 characters"
      );
    }

    try {

      await api.post("/register", form);

      toast.success("Register Success");

      navigate("/login");

    } catch (err) {

      toast.error("Register Failed");

    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-5">

      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-slate-800 p-10 rounded-2xl shadow-xl w-full max-w-md"
      >

        <h2 className="text-3xl font-bold mb-8 text-center">
          Register
        </h2>

        <input
          type="text"
          name="name"
          placeholder="Name"
          onChange={handleChange}
          className="w-full border p-3 rounded-lg mb-4"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full border p-3 rounded-lg mb-4"
          required
        />

        <input
          type="text"
          name="photo"
          placeholder="Photo URL"
          onChange={handleChange}
          className="w-full border p-3 rounded-lg mb-4"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full border p-3 rounded-lg mb-6"
          required
        />

        <button className="w-full bg-cyan-500 text-white py-3 rounded-lg font-bold">
          Register
        </button>

        <p className="mt-5 text-center">
          Already have account?

          <Link
            to="/login"
            className="text-cyan-500 ml-2"
          >
            Login
          </Link>
        </p>

      </form>
    </div>
  );
}