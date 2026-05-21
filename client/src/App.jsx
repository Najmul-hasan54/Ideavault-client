import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Ideas from "./pages/Ideas";
import AddIdea from "./pages/AddIdea";
import MyIdeas from "./pages/MyIdeas";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import IdeaDetails from "./pages/IdeaDetails";
import MyInteractions from "./pages/MyInteractions";

import PrivateRoute from "./routes/PrivateRoute";

export default function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/ideas"
          element={<Ideas />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/ideas/:id"
          element={
            <PrivateRoute>
              <IdeaDetails />
            </PrivateRoute>
          }
        />

        <Route
          path="/add-idea"
          element={
            <PrivateRoute>
              <AddIdea />
            </PrivateRoute>
          }
        />

        <Route
          path="/my-ideas"
          element={
            <PrivateRoute>
              <MyIdeas />
            </PrivateRoute>
          }
        />

        <Route
          path="/my-interactions"
          element={
            <PrivateRoute>
              <MyInteractions />
            </PrivateRoute>
          }
        />

        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}