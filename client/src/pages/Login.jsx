import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import { toast } from "react-toastify";

import api from "../api/api";

import useAuth from "../hooks/useAuth";

export default function Login() {

  const navigate = useNavigate();

  const { setUser } = useAuth();

  const [form, setForm] = useState({
    email: "",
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

    try {

      const res = await api.post(
        "/login",
        form
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      setUser(res.data.user);

      toast.success("Login Success");

      navigate("/");

    } catch (err) {

      toast.error("Invalid Credentials");

    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-5">

      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-slate-800 p-10 rounded-2xl shadow-xl w-full max-w-md"
      >

        <h2 className="text-3xl font-bold mb-8 text-center">
          Login
        </h2>

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full border p-3 rounded-lg mb-4"
          required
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
          Login
        </button>

        <p className="mt-5 text-center">
          No account?

          <Link
            to="/register"
            className="text-cyan-500 ml-2"
          >
            Register
          </Link>
        </p>

      </form>
    </div>
  );
}